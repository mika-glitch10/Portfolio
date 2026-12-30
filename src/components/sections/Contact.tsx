import { useState } from 'react';
import type { FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import type { SocialPlatform } from '../../types/portfolio';
import { GlassCard } from '../ui/GlassCard';
import { SectionHeader } from '../ui/SectionHeader';

const SOCIAL_ICONS: Record<SocialPlatform, typeof Github> = {
  github: Github,
  linkedin: Linkedin,
  email: Mail,
};

interface FormValues {
  name: string;
  email: string;
  message: string;
  honeypot: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'mailto-opened' | 'error';

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  message: '',
  honeypot: '',
};

export function Contact() {
  const { contact, socials } = portfolioData;
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please include a short message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: focus/navigate mailto if clipboard is unavailable
      window.location.href = `mailto:${contact.email}`;
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (values.honeypot) return;

    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    if (!contact.formEndpoint) {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${values.name.trim()}`);
      const body = encodeURIComponent(
        `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`,
      );
      window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
      setStatus('mailto-opened');
      setStatusMessage(
        `Your email client has been opened to send this message directly to ${contact.email}.`,
      );
      setValues(INITIAL_VALUES);
      return;
    }

    setStatus('submitting');
    setStatusMessage('');

    try {
      const response = await fetch(contact.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      setStatus('success');
      setStatusMessage('Thanks for reaching out—your message has been sent.');
      setValues(INITIAL_VALUES);
    } catch {
      setStatus('error');
      setStatusMessage(
        `Unable to send via form endpoint right now. Please email ${contact.email} directly.`,
      );
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-16"
    >
      <SectionHeader
        eyebrow={contact.eyebrow}
        title={contact.title}
        subtitle={contact.subtitle}
        id="contact-heading"
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
        {/* Direct Channels Tile */}
        <GlassCard className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-5">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1">
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              <span className="font-mono text-xs font-medium text-accent">
                {contact.availability}
              </span>
            </div>

            <div className="space-y-2">
              <p className="inline-flex items-center gap-1.5 text-sm text-ink-muted">
                <MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{contact.location}</span>
              </p>

              <div className="flex items-center justify-between gap-2 rounded-xl border border-ink/10 bg-surface/60 p-3.5 dark:border-white/[0.08] dark:bg-white/[0.03]">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="block truncate text-sm font-medium text-ink transition-colors hover:text-accent"
                  >
                    {contact.email}
                  </a>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-ink/10 bg-surface/70 px-2.5 py-1.5 font-mono text-xs text-ink-muted transition-colors hover:border-accent/40 hover:text-accent dark:border-white/10 dark:bg-white/[0.04]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      <span className="text-accent">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-2.5 border-t border-ink/10 pt-5 dark:border-white/[0.08]">
            <p className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
              Social Profiles
            </p>
            <div className="flex flex-col gap-2">
              {socials.map((social) => {
                const Icon = SOCIAL_ICONS[social.platform];
                return (
                  <a
                    key={social.platform}
                    href={social.href}
                    target={social.platform === 'email' ? undefined : '_blank'}
                    rel={social.platform === 'email' ? undefined : 'noopener noreferrer'}
                    className="group flex items-center justify-between rounded-xl border border-ink/10 bg-surface/50 px-3.5 py-2.5 text-sm transition-colors hover:border-accent/40 dark:border-white/[0.08] dark:bg-white/[0.03]"
                  >
                    <span className="flex items-center gap-2.5 font-medium text-ink group-hover:text-accent">
                      <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
                      <span>{social.label}</span>
                    </span>
                    <span className="flex items-center gap-1 font-mono text-xs text-ink-subtle">
                      <span className="hidden sm:inline">{social.handle}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </GlassCard>

        {/* Contact Form Tile */}
        <GlassCard delay={0.06} className="p-6 sm:p-8 lg:col-span-7">
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {/* Honeypot spam trap */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-company">Leave this field blank</label>
              <input
                id="contact-company"
                name="company"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={values.honeypot}
                onChange={(e) => setValues((prev) => ({ ...prev, honeypot: e.target.value }))}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="block text-xs font-medium text-ink-muted">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Alex Rivera"
                  value={values.name}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, name: e.target.value }));
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className="w-full rounded-xl border border-ink/15 bg-surface/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle focus:border-accent dark:border-white/10 dark:bg-white/[0.04]"
                />
                {errors.name ? (
                  <p id="contact-name-error" role="alert" className="text-xs text-red-500">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-email" className="block text-xs font-medium text-ink-muted">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="alex@company.com"
                  value={values.email}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, email: e.target.value }));
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className="w-full rounded-xl border border-ink/15 bg-surface/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle focus:border-accent dark:border-white/10 dark:bg-white/[0.04]"
                />
                {errors.email ? (
                  <p id="contact-email-error" role="alert" className="text-xs text-red-500">
                    {errors.email}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-message" className="block text-xs font-medium text-ink-muted">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                placeholder="Tell me about the internship role, project, or collaboration..."
                value={values.message}
                onChange={(e) => {
                  setValues((prev) => ({ ...prev, message: e.target.value }));
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                }}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                className="w-full resize-y rounded-xl border border-ink/15 bg-surface/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle focus:border-accent dark:border-white/10 dark:bg-white/[0.04]"
              />
              {errors.message ? (
                <p id="contact-message-error" role="alert" className="text-xs text-red-500">
                  {errors.message}
                </p>
              ) : null}
            </div>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition-transform duration-200 hover:-translate-y-0.5 hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
              </button>

              <p className="font-mono text-[11px] text-ink-subtle">
                {contact.formEndpoint
                  ? 'Delivered via configured form endpoint'
                  : 'Opens your default email client when submitted'}
              </p>
            </div>

            {statusMessage ? (
              <div
                role="status"
                aria-live="polite"
                className={`rounded-xl border px-4 py-3 text-xs leading-relaxed sm:text-sm ${
                  status === 'error'
                    ? 'border-red-500/40 bg-red-500/10 text-red-400'
                    : 'border-accent/40 bg-accent/10 text-ink'
                }`}
              >
                {statusMessage}
              </div>
            ) : null}
          </form>
        </GlassCard>
      </div>
    </section>
  );
}
