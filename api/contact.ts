import type { VercelRequest, VercelResponse } from "@vercel/node";
import nodemailer from "nodemailer";
import { createClient } from "@supabase/supabase-js";

// ─── Validation helpers ────────────────────────────────────────────────────────

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function verifyRecaptcha(token: string, remoteIp?: string): Promise<boolean> {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) {
    console.error("RECAPTCHA_SECRET_KEY is not set on the server.");
    return false;
  }

  const params = new URLSearchParams({ secret, response: token });
  if (remoteIp) params.append("remoteip", remoteIp);

  try {
    const verifyRes = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params.toString(),
    });

    const data = await verifyRes.json();
    return data.success === true;
  } catch (err) {
    console.error("reCAPTCHA verification request failed:", err);
    return false;
  }
}

// ─── Rate limiting ──────────────────────────────────────────────────────────
// Best-effort, in-memory limiter. Resets on cold start and isn't shared across
// concurrent instances/regions, so it won't stop a determined distributed
// attacker — but it does stop the common case (a script hammering the
// endpoint from one IP) without adding an external dependency. For stronger
// guarantees, pair this with Upstash Redis (@upstash/ratelimit) later.

const RATE_LIMIT_WINDOW_MS = 60_000; // 1 minute
const RATE_LIMIT_MAX_REQUESTS = 5;

const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (requestLog.get(ip) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );

  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestLog.set(ip, timestamps);
    return true;
  }

  timestamps.push(now);
  requestLog.set(ip, timestamps);

  if (requestLog.size > 5000) {
    requestLog.clear();
  }

  return false;
}

// ─── Handler ──────────────────────────────────────────────────────────────────

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).json({ message: "Method not allowed" });
  }

  const clientIp =
    (req.headers["x-forwarded-for"] as string)?.split(",")[0]?.trim() ||
    req.socket?.remoteAddress ||
    "unknown";

  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      message: "Too many requests. Please wait a minute and try again.",
    });
  }

  const { name: rawName, email: rawEmail, message: rawMessage, recaptchaToken } = req.body ?? {};

  // Basic validation
  if (!rawName || !rawEmail || !rawMessage) {
    return res.status(400).json({ message: "All fields are required." });
  }

  if (typeof rawName !== "string" || typeof rawEmail !== "string" || typeof rawMessage !== "string") {
    return res.status(400).json({ message: "Invalid input." });
  }

  const name = rawName.trim();
  const email = rawEmail.trim();
  const message = rawMessage.trim();
  if (!name || !email || !message) {
    return res.status(400).json({ message: "All fields are required." });
  }

  if (!isValidEmail(email)) {
    return res.status(400).json({ message: "Please enter a valid email address." });
  }

  if (name.length > 100 || email.length > 150 || message.length > 5000) {
    return res.status(400).json({ message: "Input too long." });
  }

  if (!recaptchaToken || typeof recaptchaToken !== "string") {
    return res.status(400).json({ message: "Please complete the CAPTCHA." });
  }

  const captchaValid = await verifyRecaptcha(recaptchaToken, clientIp);
  if (!captchaValid) {
    return res.status(400).json({ message: "CAPTCHA verification failed. Please try again." });
  }

  const errors: string[] = [];

  // ─── 1. Save to Supabase ────────────────────────────────────────────────────

  try {
    const supabase = createClient(
      process.env.SUPABASE_URL!,
      process.env.SUPABASE_ANON_KEY!
    );

    const { error: dbError } = await supabase
      .from("contact_messages")
      .insert([{ name, email, message }]);

    if (dbError) {
      console.error("Supabase insert error:", dbError);
      errors.push("database");
    }
  } catch (err) {
    console.error("Supabase error:", err);
    errors.push("database");
  }

  // ─── 2. Send email notification ─────────────────────────────────────────────

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message);

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      replyTo: email,
      subject: `📬 New message from ${safeName} — Portfolio`,
      html: `
        <div style="font-family: monospace; background: #0a0a0a; color: #e5e5e5; padding: 32px; border-radius: 8px; max-width: 600px;">
          <h2 style="color: #00d9ff; margin-top: 0; letter-spacing: 2px;">NEW PORTFOLIO MESSAGE</h2>
          <hr style="border-color: #333; margin: 16px 0;" />
          <p><span style="color: #888;">FROM:</span>&nbsp;&nbsp; ${safeName}</p>
          <p><span style="color: #888;">EMAIL:</span>&nbsp; <a href="mailto:${safeEmail}" style="color: #00d9ff;">${safeEmail}</a></p>
          <hr style="border-color: #333; margin: 16px 0;" />
          <p style="color: #888; margin-bottom: 8px;">MESSAGE:</p>
          <p style="background: #111; padding: 16px; border-left: 3px solid #00d9ff; border-radius: 4px; white-space: pre-wrap;">${safeMessage}</p>
          <hr style="border-color: #333; margin: 16px 0;" />
          <p style="color: #555; font-size: 11px;">Sent via anchal-portfolio · Hit reply to respond directly to ${safeName}</p>
        </div>
      `,
    });
  } catch (err) {
    console.error("Email error:", err);
    errors.push("email");
  }

  // ─── Response ────────────────────────────────────────────────────────────────

  if (errors.length === 2) {
    return res.status(500).json({
      message: "Something went wrong. Please try emailing directly.",
    });
  }

  if (errors.includes("email")) {
    console.warn("Message saved to DB but email failed");
  }
  if (errors.includes("database")) {
    console.warn("Email sent but DB save failed");
  }

  return res.status(200).json({ message: "Message sent successfully!" });
}
