import React, { useState, useEffect, useRef } from "react";
import {
  Github,
  Linkedin,
  Instagram,
  Twitter,
  Send,
  Mail,
  Copy,
  Check,
} from "lucide-react";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";

// ─── reCAPTCHA global typing ────────────────────────────────────────────────
declare global {
  interface Window {
    grecaptcha: {
      ready: (cb: () => void) => void;
      render: (
        container: string | HTMLElement,
        params: {
          sitekey: string;
          theme?: "light" | "dark";
          callback?: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
        }
      ) => number;
      reset: (widgetId?: number) => void;
    };
  }
}

const RECAPTCHA_SITE_KEY = (import.meta.env.VITE_RECAPTCHA_SITE_KEY ?? process.env.RECAPTCHA_SITE_KEY) as string | undefined;

const socialLinks = [
  { icon: <Github size={18} />, href: "https://github.com/kayastha-07", name: "GitHub" },
  {
    icon: <Linkedin size={18} />,
    href: "https://www.linkedin.com/in/anchal-shrivastav-647141276?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    name: "LinkedIn",
  },
  {
    icon: <Instagram size={18} />,
    href: "https://www.instagram.com/4bhishek.s?igsh=aG5kaW5ma280eGdh",
    name: "Instagram",
  },
  { icon: <Twitter size={18} />, href: "https://x.com/shinha_abhi", name: "Twitter" },
];

const email = "srivastavaak2021@gmail.com";

const SectionWrapper: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });
  return (
    <div
      ref={ref as any}
      className={`transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
    >
      {children}
    </div>
  );
};

const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [captchaError, setCaptchaError] = useState(false);

  const recaptchaContainerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<number | null>(null);

  // Load the reCAPTCHA script once and render the checkbox widget
  useEffect(() => {
    if (!RECAPTCHA_SITE_KEY) {
      console.warn("RECAPTCHA_SITE_KEY is not set — the CAPTCHA widget will not render.");
      return;
    }

    const renderWidget = () => {
      if (!recaptchaContainerRef.current || widgetIdRef.current !== null) return;
      widgetIdRef.current = window.grecaptcha.render(recaptchaContainerRef.current, {
        sitekey: RECAPTCHA_SITE_KEY,
        theme: "dark",
        callback: (token: string) => {
          setCaptchaToken(token);
          setCaptchaError(false);
        },
        "expired-callback": () => setCaptchaToken(null),
        "error-callback": () => setCaptchaToken(null),
      });
    };

    if (window.grecaptcha && window.grecaptcha.render) {
      window.grecaptcha.ready(renderWidget);
      return;
    }

    const existingScript = document.getElementById(
      "recaptcha-script"
    ) as HTMLScriptElement | null;

    if (existingScript) {
      existingScript.addEventListener("load", () => window.grecaptcha.ready(renderWidget));
      return;
    }

    const script = document.createElement("script");
    script.id = "recaptcha-script";
    script.src = "https://www.google.com/recaptcha/api.js?render=explicit";
    script.async = true;
    script.defer = true;
    script.onload = () => window.grecaptcha.ready(renderWidget);
    document.head.appendChild(script);
  }, []);

  const resetCaptcha = () => {
    if (window.grecaptcha && widgetIdRef.current !== null) {
      window.grecaptcha.reset(widgetIdRef.current);
    }
    setCaptchaToken(null);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!captchaToken) {
      setCaptchaError(true);
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email: emailInput,
          message,
          recaptchaToken: captchaToken,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to send message");
      }

      alert("Message sent successfully!");
      setName("");
      setEmailInput("");
      setMessage("");
    } catch (err: any) {
      alert(err.message || "Something went wrong");
    } finally {
      setLoading(false);
      resetCaptcha();
    }
  };

  return (
    <SectionWrapper>
      <section id="contact" className="py-32 relative">
        <div className="max-w-5xl mx-auto px-6 space-y-16 relative z-10">
          <div className="flex flex-col space-y-4">
            <span className="text-xs font-bold tracking-widest text-brand-purple uppercase">
              // 07 . CONNECTION
            </span>
            <h2 className="text-4xl sm:text-5xl font-display font-black tracking-tight text-white leading-none">
              GET IN TOUCH
            </h2>
            <div className="w-12 h-1 bg-gradient-to-r from-brand-cyan to-brand-purple rounded" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 glass-card p-8 border border-white/5 bg-white/[0.01] rounded-2xl">
              <h3 className="font-mono text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-6">
                SECURE MESSAGE CHANNEL
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <input
                    type="text"
                    placeholder="Your Name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-4 text-sm glass-input focus:border-brand-cyan transition-colors bg-white/[0.01] border border-white/5 rounded-xl outline-none"
                  />
                </div>

                <div>
                  <input
                    type="email"
                    placeholder="Your Email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className="w-full p-4 text-sm glass-input focus:border-brand-cyan transition-colors bg-white/[0.01] border border-white/5 rounded-xl outline-none"
                  />
                </div>

                <div>
                  <textarea
                    placeholder="Your Message"
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full p-4 text-sm glass-input focus:border-brand-cyan transition-colors bg-white/[0.01] border border-white/5 rounded-xl outline-none"
                  />
                </div>

                <div>
                  <div ref={recaptchaContainerRef} />
                  {captchaError && (
                    <p className="text-xs text-red-400 mt-2 font-mono">
                      Please complete the CAPTCHA before sending.
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loading || !captchaToken}
                  data-cursor="pointer"
                  className="premium-btn w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white hover:bg-brand-cyan text-black font-bold text-xs uppercase tracking-widest rounded-xl transition-all duration-300 shadow-[0_4px_15px_rgba(255,255,255,0.05)] disabled:opacity-50"
                >
                  <Send size={14} />
                  <span>{loading ? "Sending..." : "Send Secure Message"}</span>
                </button>
              </form>
            </div>

            <div className="lg:col-span-5 space-y-8 flex flex-col justify-center h-full">
              <div className="space-y-4">
                <h3 className="font-mono text-[10px] font-bold uppercase tracking-widest text-gray-500">
                  COGNITIVE CONTACT
                </h3>
                <p className="text-gray-400 text-sm font-light leading-relaxed">
                  Open for technical collaboration, internships, backend integrations, and machine learning research opportunities. Reach out, let's build something beautiful.
                </p>
              </div>

              <div className="p-5 glass-card border border-white/5 bg-white/[0.01] rounded-2xl space-y-3">
                <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest block">Primary Mailbox</span>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3 text-brand-cyan">
                    <Mail size={16} />
                    <span className="text-sm font-mono text-white select-all">{email}</span>
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    data-cursor="pointer"
                    className="p-2 bg-white/5 border border-white/10 hover:border-brand-cyan/40 rounded-lg text-gray-400 hover:text-brand-cyan transition-all"
                    title="Copy to clipboard"
                  >
                    {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest block">Social Transmissions</span>
                <div className="flex items-center gap-4">
                  {socialLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={link.name}
                      data-cursor="pointer"
                      className="w-12 h-12 flex items-center justify-center bg-white/5 hover:bg-brand-cyan/10 border border-white/5 hover:border-brand-cyan/30 rounded-2xl text-gray-400 hover:text-brand-cyan transition-all duration-300 scale-100 hover:scale-105"
                    >
                      {link.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SectionWrapper>
  );
};

export default Contact;
