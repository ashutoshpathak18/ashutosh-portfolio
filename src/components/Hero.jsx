import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { profile } from '../data/profile';
import { socialLinks } from '../data/socialLinks';
import { withBasePath } from '../utils/assetPath';

const ICON_MAP = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
};

export default function Hero() {
  const [imgError, setImgError] = useState(false);
  const heroSocials = socialLinks.filter((s) => s.visible && s.showInHero);
  const hasAvatar = Boolean(profile.avatar.src) && !imgError;

  return (
    <section
      id="home"
      className="relative flex min-h-[92vh] items-center overflow-hidden pt-24 pb-16 sm:pt-28"
    >
      {/* Subtle ambient background accents */}
      <div
        className="bg-grid-subtle pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000_40%,transparent_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-16 left-1/4 h-72 w-72 -translate-x-1/2 rounded-full bg-violet-600/12 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-1/6 bottom-10 h-64 w-64 rounded-full bg-sky-500/10 blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          {/* Left Column: Introduction */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/4 px-3.5 py-1.5 text-xs font-medium text-zinc-300"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-400" />
              </span>
              <span>{profile.availability}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl leading-[1.08] font-bold tracking-tight text-zinc-50 sm:text-5xl lg:text-6xl"
            >
              <span className="block text-zinc-300">{profile.greeting}</span>
              <span className="mt-1 block bg-gradient-to-r from-zinc-50 via-zinc-100 to-violet-300 bg-clip-text text-transparent">
                {profile.name}.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 font-display text-xl font-medium tracking-tight text-sky-400 sm:text-2xl"
            >
              {profile.role}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-[17px]"
            >
              {profile.heroBio}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.26 }}
              className="mt-5 flex items-center gap-2 text-sm text-zinc-500"
            >
              <MapPin className="h-4 w-4 text-zinc-500" aria-hidden="true" />
              <span>{profile.location}</span>
            </motion.div>

            {/* Primary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.32 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-zinc-100 px-5 py-3 text-sm font-semibold text-zinc-950 transition-all hover:bg-white hover:shadow-[0_0_24px_rgba(139,92,246,0.3)]"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={withBasePath(profile.resumeUrl)}
                download={profile.resumeFileName}
                className="inline-flex items-center gap-2 rounded-xl border border-white/14 bg-white/5 px-5 py-3 text-sm font-medium text-zinc-200 transition-all hover:border-violet-400/45 hover:bg-violet-500/12 hover:text-white"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.4 }}
              className="mt-8 flex items-center gap-3"
            >
              {heroSocials.map((social) => {
                const Icon = ICON_MAP[social.icon] || Github;
                return (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={
                      social.isPlaceholder
                        ? `${social.label} (placeholder link — update in src/data/socialLinks.js)`
                        : social.label
                    }
                    title={
                      social.isPlaceholder
                        ? `Placeholder ${social.label} URL — update in src/data/socialLinks.js`
                        : social.label
                    }
                    className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#0e1118] px-3 py-2 text-xs font-medium text-zinc-300 transition-all hover:border-sky-400/40 hover:text-sky-300"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{social.label}</span>
                  </a>
                );
              })}
            </motion.div>
          </div>

          {/* Right Column: Profile Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-[330px] lg:ml-auto lg:mr-0"
          >
            <div className="relative">
              {/* Subtle corner glow behind frame */}
              <div
                className="absolute -inset-2 rounded-[28px] bg-gradient-to-tr from-violet-600/20 via-transparent to-sky-500/20 blur-xl"
                aria-hidden="true"
              />

              <div className="card-surface relative overflow-hidden rounded-3xl p-2">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[20px] bg-white ring-1 ring-white/10">
                  {hasAvatar ? (
                    <img
                      src={withBasePath(profile.avatar.src)}
                      alt={profile.avatar.alt}
                      onError={() => setImgError(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                      {/* Minimal geometric frame lines */}
                      <div
                        className="bg-grid-subtle pointer-events-none absolute inset-0 opacity-70"
                        aria-hidden="true"
                      />
                      <div
                        className="relative flex h-28 w-28 items-center justify-center rounded-2xl border border-violet-400/30 bg-gradient-to-br from-violet-500/15 to-sky-500/10 shadow-inner"
                      >
                        <span className="font-display text-4xl font-bold tracking-tight text-zinc-100">
                          {profile.avatar.initials}
                        </span>
                      </div>
                      <p className="relative mt-6 font-mono text-[11px] tracking-[0.14em] uppercase text-zinc-400">
                        Profile Photo Placeholder
                      </p>
                      <p className="relative mt-2 max-w-[200px] text-xs leading-relaxed text-zinc-500">
                        {profile.avatar.placeholderHint}
                      </p>
                    </div>
                  )}
                </div>

                {/* Compact quick facts footer inside card */}
                <div className="grid grid-cols-2 gap-px overflow-hidden rounded-b-[18px] pt-2">
                  {profile.quickFacts.slice(0, 2).map((fact) => (
                    <div
                      key={fact.label}
                      className="rounded-xl bg-white/[0.02] px-3 py-2.5"
                    >
                      <div className="font-mono text-[10px] tracking-wider uppercase text-zinc-500">
                        {fact.label}
                      </div>
                      <div className="mt-0.5 text-xs font-medium text-zinc-200">
                        {fact.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom quick-facts strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.44 }}
          className="mt-14 grid grid-cols-2 gap-4 border-t border-white/8 pt-8 sm:grid-cols-4"
        >
          {profile.quickFacts.map((item) => (
            <div key={item.label}>
              <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-zinc-500">
                {item.label}
              </p>
              <p className="mt-1 text-sm font-medium text-zinc-200 sm:text-[15px]">
                {item.value}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
