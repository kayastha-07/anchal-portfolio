import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Check, Copy, Github, Instagram, Linkedin, Send, Twitter } from 'lucide-react';
import { ContactImprint } from './Sketchbook';

declare global {
  interface Window {
    grecaptcha: {
      ready: (cb: () => void) => void;
      render: (
        container: string | HTMLElement,
        params: {
          sitekey: string;
          theme?: "light" | "dark";
          size?: "normal" | "compact";
          callback?: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
        }
      ) => number;
      reset: (widgetId?: number) => void;
    };
  }
}

const RECAPTCHA_SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY as string | undefined;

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

const Contact = () => {
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [captchaState, setCaptchaState] = useState<'loading' | 'ready' | 'unavailable'>(
    RECAPTCHA_SITE_KEY ? 'loading' : 'unavailable',
  );
  const [sending, setSending] = useState(false);
  const [loadCaptcha, setLoadCaptcha] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'success' | 'error'; text: string }>();
  const [copyState, setCopyState] = useState('');
  const captchaContainer = useRef<HTMLDivElement>(null);
  const widgetId = useRef<number | null>(null);

  useEffect(() => {
    const container = captchaContainer.current;
    if (!RECAPTCHA_SITE_KEY || !container || loadCaptcha) return;
    if (!('IntersectionObserver' in window)) {
      setLoadCaptcha(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setLoadCaptcha(true);
    }, { rootMargin: '500px 0px' });
    observer.observe(container);
    return () => observer.disconnect();
  }, [loadCaptcha]);

  useEffect(() => {
    if (!loadCaptcha || !RECAPTCHA_SITE_KEY) return;
    const siteKey = RECAPTCHA_SITE_KEY;
    let active = true;
    let mount: HTMLDivElement | null = null;
    const unavailable = () => {
      if (!active) return;
      setCaptchaToken(null);
      setCaptchaState('unavailable');
    };
    const render = () => {
      if (!active || !captchaContainer.current || widgetId.current !== null) return;
      try {
        mount = document.createElement('div');
        captchaContainer.current.replaceChildren(mount);
        widgetId.current = window.grecaptcha.render(mount, {
          sitekey: siteKey,
          theme: 'dark',
          size: 'compact',
          callback: (token) => {
            if (!active) return;
            setCaptchaToken(token);
            setCaptchaState('ready');
          },
          'expired-callback': () => setCaptchaToken(null),
          'error-callback': unavailable,
        });
        setCaptchaState('ready');
      } catch {
        unavailable();
      }
    };
    const ready = () => {
      if (window.grecaptcha?.ready) window.grecaptcha.ready(render);
      else unavailable();
    };

    let script: HTMLScriptElement | null = null;
    if (window.grecaptcha?.render) {
      ready();
    } else {
      const existing = document.querySelector<HTMLScriptElement>('#recaptcha-script');
      script = existing ?? document.createElement('script');
      script.addEventListener('load', ready);
      script.addEventListener('error', unavailable);
      if (!existing) {
        script.id = 'recaptcha-script';
        script.src = 'https://www.google.com/recaptcha/api.js?render=explicit';
        script.async = true;
        document.head.appendChild(script);
      }
    }

    return () => {
      active = false;
      script?.removeEventListener('load', ready);
      script?.removeEventListener('error', unavailable);
      mount?.remove();
      widgetId.current = null;
    };
  }, [loadCaptcha]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopyState('Email copied.');
    } catch {
      setCopyState('Couldn’t copy. Select the address to copy it manually.');
    }
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!captchaToken || sending) return;
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    setSending(true);
    setFeedback(undefined);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...fields, recaptchaToken: captchaToken }),
      });
      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.message) throw new Error(data?.message || 'Couldn’t send your message.');
      form.reset();
      setFeedback({ kind: 'success', text: 'Message sent. Thanks for reaching out!' });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Couldn’t send your message.';
      setFeedback({ kind: 'error', text: `${message} You can also reach me directly by email.` });
    } finally {
      setSending(false);
      setCaptchaToken(null);
      if (widgetId.current !== null) window.grecaptcha?.reset(widgetId.current);
    }
  };

  return (
    <section id="contact" className="section wrap">
      <div className="contact-panel">
        <div className="contact-intro">
          <p className="eyebrow">Contact</p>
          <h2 className="section-title">Get in touch<span>.</span></h2>
          <p>I’m open to internships, freelance projects, and technical collaborations.</p>
          <div className="email-row">
            <a href={`mailto:${email}`}>{email}</a>
            <button type="button" className="icon-button" aria-label="Copy email address" onClick={copyEmail}>
              {copyState === 'Email copied.' ? <Check size={17} /> : <Copy size={17} />}
            </button>
          </div>
          <p role="status" className="copy-feedback">{copyState}</p>
          <ul className="social-list">
            {socialLinks.map(link => (
              <li key={link.name}>
                <a className="icon-button" href={link.href} target="_blank" rel="noreferrer" aria-label={link.name}>{link.icon}</a>
              </li>
            ))}
          </ul>
          <p className="contact-shortcut"><kbd>Ctrl / ⌘</kbd> + <kbd>K</kbd> Focus the message form</p>
          <ContactImprint />
        </div>
        <form className="surface contact-form" onSubmit={submit} onFocusCapture={() => setLoadCaptcha(true)}>
          <div className="form-heading"><Send size={16} aria-hidden="true" /><h3>New message</h3></div>
          <label>Name<input type="text" name="name" autoComplete="name" maxLength={100} readOnly={sending} required /></label>
          <label>Email<input type="email" name="email" autoComplete="email" maxLength={150} readOnly={sending} required /></label>
          <label>Message<textarea name="message" rows={4} maxLength={5000} readOnly={sending} required /></label>
          <div ref={captchaContainer} />
          {captchaState !== 'ready' && (
            <p role="status" className="form-status">
              {captchaState === 'loading' ? 'Loading verification…' : <>Form verification is unavailable. <a className="underline" href={`mailto:${email}`}>Email me directly</a>.</>}
            </p>
          )}
          {feedback && <p role="status" className="form-status" data-kind={feedback.kind}>{feedback.text}</p>}
          <button className="button button-primary" disabled={sending || !captchaToken} type="submit">
            {sending ? 'Sending…' : 'Send message'} <Send size={16} />
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
