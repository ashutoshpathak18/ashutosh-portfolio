import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, Sparkles } from 'lucide-react';
import { experiencePlaceholder, experiences } from '../data/experience';
import SectionHeader from './SectionHeader';

export default function Experience() {
  const hasExperiences = experiences.length > 0;

  return (
    <section
      id="experience"
      className="relative border-t border-white/6 bg-[#0b0e14]/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          eyebrow="Experience"
          title="Internships & professional experience."
          description="Only verified roles, organizations, and dates are displayed here."
        />

        {hasExperiences ? (
          <div className="relative space-y-6 before:absolute before:top-2 before:bottom-2 before:left-[19px] before:w-px before:bg-white/10">
            {experiences.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, delay: idx * 0.06 }}
                className="relative pl-12"
              >
                <span
                  className="absolute top-6 left-2.5 flex h-5 w-5 items-center justify-center rounded-full border border-violet-400/50 bg-[#090b10]"
                  aria-hidden="true"
                >
                  <span className="h-2 w-2 rounded-full bg-violet-400" />
                </span>

                <div className="card-surface rounded-2xl p-6 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-zinc-100 sm:text-xl">
                        {item.role}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-sky-400">
                        {item.organization}
                        {item.type ? ` · ${item.type}` : ''}
                      </p>
                    </div>
                    <div className="flex flex-col items-start gap-1 text-xs text-zinc-400 sm:items-end">
                      {item.duration && (
                        <span className="inline-flex items-center gap-1.5 font-mono">
                          <Calendar className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                          {item.duration}
                        </span>
                      )}
                      {item.location && (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                          {item.location}
                        </span>
                      )}
                    </div>
                  </div>

                  {item.responsibilities?.length > 0 && (
                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-zinc-400">
                      {item.responsibilities.map((point, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400/70"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {item.technologies?.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/10 bg-[#090b10] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42 }}
            className="card-surface rounded-2xl border-dashed p-7 sm:p-9"
          >
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/10 text-violet-300">
                <Briefcase className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="flex-1">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1 font-mono text-[10px] tracking-[0.12em] uppercase text-sky-300">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  <span>Editable Placeholder</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-semibold text-zinc-100">
                  {experiencePlaceholder.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-sky-400">
                  {experiencePlaceholder.subtitle}
                </p>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400">
                  {experiencePlaceholder.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {experiencePlaceholder.lookingFor.map((role) => (
                    <span
                      key={role}
                      className="rounded-lg border border-white/10 bg-[#090b10] px-3 py-1.5 text-xs text-zinc-300"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
