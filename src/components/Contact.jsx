import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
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

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const visibleSocials = socialLinks.filter((s) => s.visible);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be blocked in insecure contexts
    }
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

        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {/* Direct Email Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42 }}
            className="card-surface flex flex-col justify-between rounded-2xl p-6 sm:p-7"
          >
            <div>
              <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-violet-300">
                Direct Email
              </p>
              <div className="mt-3 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="truncate text-base font-medium text-zinc-100 transition-colors hover:text-sky-300 sm:text-lg"
                >
                  {profile.contact.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email address"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-300 transition-colors hover:border-sky-400/40 hover:text-sky-200"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
              {profile.contact.secondaryEmail && (
                <p className="mt-2.5 text-sm text-zinc-400">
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
                  Placeholder address — update in{' '}
                  <code className="font-mono text-zinc-400">src/data/profile.js</code>
                </p>
              )}
            </div>

            {profile.contact.phone && (
              <div className="mt-6 border-t border-white/8 pt-5">
                <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-zinc-500">
                  Phone
                </p>
                <a
                  href={profile.contact.phoneHref || `tel:${profile.contact.phone}`}
                  className="mt-1.5 inline-flex items-center gap-2 text-sm font-medium text-zinc-200 transition-colors hover:text-sky-300"
                >
                  <Phone className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <span>{profile.contact.phone}</span>
                </a>
              </div>
            )}
          </motion.div>

          {/* Social Directory */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42, delay: 0.06 }}
            className="card-surface rounded-2xl p-6 sm:p-7"
          >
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
          </motion.div>
        </div>
      </div>
    </section>
  );
}
