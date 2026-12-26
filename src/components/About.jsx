import { motion } from 'framer-motion';
import { Compass, Layers, Workflow } from 'lucide-react';
import { profile } from '../data/profile';
import SectionHeader from './SectionHeader';

const APPROACH_ICONS = [Compass, Layers, Workflow];

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="About Me"
          title="Building practical foundations in AI, data, and Python engineering."
        />

        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="space-y-5"
          >
            <p className="text-lg leading-relaxed font-medium text-zinc-200">
              {profile.about.lead}
            </p>
            {profile.about.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-zinc-400"
              >
                {paragraph}
              </p>
            ))}
          </motion.div>

          {/* Interests Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="card-surface rounded-2xl p-6"
          >
            <h3 className="font-mono text-xs tracking-[0.14em] uppercase text-violet-300">
              Core Areas of Interest
            </h3>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {profile.about.interests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-zinc-200 transition-colors hover:border-sky-400/35 hover:text-sky-200"
                >
                  {interest}
                </span>
              ))}
            </div>
            <div className="mt-6 space-y-2 border-t border-white/8 pt-5 text-sm text-zinc-400">
              <div>
                <span className="font-medium text-zinc-200">Education:</span>{' '}
                B.Tech CSE · CDGI, RGPV University · 2023 – 2027
              </div>
              {profile.about.languages?.length > 0 && (
                <div>
                  <span className="font-medium text-zinc-200">Languages:</span>{' '}
                  {profile.about.languages.join(', ')}
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Approach Grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {profile.about.approach.map((item, idx) => {
            const Icon = APPROACH_ICONS[idx % APPROACH_ICONS.length];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.42, delay: idx * 0.06 }}
                className="card-surface rounded-2xl p-6"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/25 bg-violet-500/10 text-violet-300">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-base font-semibold text-zinc-100">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
