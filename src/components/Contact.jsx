import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  Copy,
  Github,
  Info,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { profile } from '../data/profile';
import { socialLinks } from '../data/socialLinks';
import SectionHeader from './SectionHeader';

const ICON_MAP = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
  phone: Phone,
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | unconfigured | error
  const [copied, setCopied] = useState(false);

  const visibleSocials = socialLinks.filter((s) => s.visible);
  const hasEndpoint = Boolean(profile.contact.formEndpoint);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!form.email.trim() || !EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please write a brief message (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be blocked in insecure contexts
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (!hasEndpoint) {
      // Honest handling: do NOT fake a successful submission without a backend/service.
      setStatus('unconfigured');
      return;
    }

    setStatus('submitting');
    try {
      const response = await fetch(profile.contact.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
        }),
      });
      if (!response.ok) throw new Error('Submission failed');
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
      setErrors({});
    } catch {
      setStatus('error');
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    return `mailto:${profile.contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="relative border-t border-white/6 bg-[#0b0e14]/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="08"
          eyebrow="Contact"
          title={profile.contact.heading}
          description={profile.contact.description}
        />

        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          {/* Left: Direct Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42 }}
            className="space-y-5"
          >
            {/* Email Card */}
            <div className="card-surface rounded-2xl p-6">
              <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-violet-300">
                Direct Email
              </p>
              <div className="mt-2.5 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="truncate text-sm font-medium text-zinc-100 transition-colors hover:text-sky-300 sm:text-base"
                >
                  {profile.contact.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-300 transition-colors hover:border-sky-400/40 hover:text-sky-200"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
              {profile.contact.secondaryEmail && (
                <p className="mt-2 text-xs text-zinc-400">
                  Academic:{' '}
                  <a
                    href={`mailto:${profile.contact.secondaryEmail}`}
                    className="font-mono text-zinc-300 transition-colors hover:text-sky-300"
                  >
                    {profile.contact.secondaryEmail}
                  </a>
                </p>
              )}
              {profile.contact.isEmailPlaceholder && (
                <p className="mt-2 text-xs text-zinc-500">
                  Placeholder address — update in <code className="font-mono text-zinc-400">src/data/profile.js</code>
                </p>
              )}
            </div>

            {/* Social Directory */}
            <div className="card-surface rounded-2xl p-6">
              <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-sky-400">
                Profiles &amp; Direct Links
              </p>
              <div className="mt-4 space-y-2.5">
                {visibleSocials.map((social) => {
                  const Icon = ICON_MAP[social.icon] || Github;
                  const isDirect =
                    social.url.startsWith('mailto:') ||
                    social.url.startsWith('tel:');
                  return (
                    <a
                      key={social.id}
                      href={social.url}
                      target={isDirect ? undefined : '_blank'}
                      rel={isDirect ? undefined : 'noreferrer noopener'}
                      className="flex items-center justify-between rounded-xl border border-white/8 bg-[#090b10] px-4 py-3 text-sm transition-colors hover:border-violet-400/40"
                    >
                      <span className="flex items-center gap-3 text-zinc-200">
                        <Icon className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                        <span className="font-medium">{social.label}</span>
                      </span>
                      <span className="truncate pl-3 font-mono text-xs text-zinc-500">
                        {social.handle}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right: Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42, delay: 0.08 }}
            className="card-surface rounded-2xl p-6 sm:p-8"
          >
            {!hasEndpoint && (
              <div className="mb-6 flex items-start gap-2.5 rounded-xl border border-sky-400/25 bg-sky-500/[0.07] p-3.5 text-xs leading-relaxed text-sky-200">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                <span>
                  This form validates input locally and does not send emails yet
                  because no backend or service endpoint is configured. Add a free
                  Formspree or Web3Forms URL to{' '}
                  <code className="font-mono text-sky-100">profile.contact.formEndpoint</code>{' '}
                  in <code className="font-mono text-sky-100">src/data/profile.js</code> to enable live submissions.
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-medium text-zinc-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                    }}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="w-full rounded-xl border border-white/10 bg-[#090b10] px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 transition-colors focus:border-violet-400/60 focus:outline-none"
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      className="mt-1.5 text-xs text-rose-400"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-medium text-zinc-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                    }}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className="w-full rounded-xl border border-white/10 bg-[#090b10] px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 transition-colors focus:border-violet-400/60 focus:outline-none"
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      className="mt-1.5 text-xs text-rose-400"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-medium text-zinc-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) setErrors((prev) => ({ ...prev, message: '' }));
                  }}
                  placeholder="Share details about the opportunity, project, or question..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className="w-full resize-y rounded-xl border border-white/10 bg-[#090b10] px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 transition-colors focus:border-violet-400/60 focus:outline-none"
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    className="mt-1.5 text-xs text-rose-400"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center gap-2 rounded-xl bg-zinc-100 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-all hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {status === 'submitting'
                      ? 'Sending...'
                      : hasEndpoint
                      ? 'Send Message'
                      : 'Validate Message'}
                  </span>
                </button>
              </div>

              {/* Status Feedback */}
              {status === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-3.5 text-xs text-emerald-200"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>Message submitted successfully. Thank you for reaching out!</span>
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-rose-400/30 bg-rose-500/10 p-3.5 text-xs text-rose-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  <span>
                    Could not submit your message. Please try again or email directly at{' '}
                    {profile.contact.email}.
                  </span>
                </div>
              )}

              {status === 'unconfigured' && (
                <div
                  role="status"
                  className="rounded-xl border border-violet-400/30 bg-violet-500/10 p-4 text-xs leading-relaxed text-violet-100"
                >
                  <p className="font-medium">
                    Your input is valid — no backend service is connected yet, so nothing was sent.
                  </p>
                  <p className="mt-1.5 text-violet-200/80">
                    You can open your email app with this message pre-filled instead:
                  </p>
                  <a
                    href={buildMailtoHref()}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-violet-300/40 bg-violet-500/20 px-3 py-1.5 font-medium text-white transition-colors hover:bg-violet-500/30"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open Email Draft</span>
                  </a>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
