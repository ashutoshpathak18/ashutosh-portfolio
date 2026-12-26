import { motion } from 'framer-motion';
import { Award, CheckCircle2, Users } from 'lucide-react';
import {
  achievements,
  achievementsPlaceholder,
  leadershipRoles,
} from '../data/leadership';
import SectionHeader from './SectionHeader';

export default function Leadership() {
  const visibleRoles = leadershipRoles.filter((r) => r.visible);
  const visibleAchievements = achievements.filter((a) => a.visible);

  return (
    <section
      id="leadership"
      className="relative border-t border-white/6 bg-[#0b0e14]/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          eyebrow="Leadership & Achievements"
          title="Community leadership and verified milestones."
        />

        <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          {/* Leadership Roles */}
          <div className="space-y-5">
            {visibleRoles.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, delay: idx * 0.06 }}
                className="card-surface rounded-2xl p-6 sm:p-7"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/10 text-violet-300">
                    <Users className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-xl font-semibold text-zinc-100">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-sky-400">
                      {item.organization}
                    </p>
                    <p
                      className={`mt-1 font-mono text-[11px] ${
                        item.isDurationPlaceholder
                          ? 'text-zinc-500 italic'
                          : 'text-zinc-400'
                      }`}
                    >
                      {item.duration}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                  {item.summary}
                </p>

                {item.responsibilities?.length > 0 && (
                  <ul className="mt-4 space-y-2">
                    {item.responsibilities.map((point, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm text-zinc-300"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-violet-400"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.article>
            ))}
          </div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42, delay: 0.08 }}
            className="flex flex-col gap-4"
          >
            {visibleAchievements.length > 0 ? (
              visibleAchievements.map((ach) => (
                <div key={ach.id} className="card-surface rounded-2xl p-6">
                  <div className="flex items-center gap-2.5">
                    <Award className="h-4.5 w-4.5 text-sky-400" aria-hidden="true" />
                    <h3 className="font-display text-base font-semibold text-zinc-100">
                      {ach.title}
                    </h3>
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-zinc-500">
                    {ach.issuer} {ach.date ? `· ${ach.date}` : ''}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {ach.description}
                  </p>
                </div>
              ))
            ) : (
              <div className="card-surface flex h-full flex-col justify-center rounded-2xl border-dashed p-6">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/10 text-sky-300">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-zinc-500">
                  Editable Placeholder
                </span>
                <h3 className="mt-1.5 font-display text-base font-semibold text-zinc-100">
                  {achievementsPlaceholder.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {achievementsPlaceholder.description}
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
