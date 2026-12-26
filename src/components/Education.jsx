import { motion } from 'framer-motion';
import { BookOpen, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { education } from '../data/education';
import SectionHeader from './SectionHeader';

export default function Education() {
  return (
    <section id="education" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          eyebrow="Education"
          title="Academic background."
        />

        <div className="space-y-6">
          {education.map((edu, idx) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="card-surface rounded-2xl p-6 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/10 text-sky-300">
                    <GraduationCap className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="inline-block rounded-full border border-violet-400/30 bg-violet-500/10 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.12em] uppercase text-violet-300">
                      {edu.status}
                    </span>
                    <h3 className="mt-2.5 font-display text-xl font-semibold text-zinc-100 sm:text-2xl">
                      {edu.degree}
                    </h3>
                    <p className="mt-1.5 text-base font-medium text-sky-400">
                      {edu.institution}
                    </p>
                    <p className="mt-0.5 text-sm text-zinc-400">
                      {edu.affiliation}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5 text-sm text-zinc-400 lg:items-end lg:text-right">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-200">
                    <Calendar className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
                    {edu.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs">
                    <MapPin className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                    {edu.location}
                  </span>
                  {edu.grade && (
                    <span className="mt-1 font-mono text-xs text-sky-300">
                      {edu.grade}
                    </span>
                  )}
                </div>
              </div>

              {edu.highlights?.length > 0 && (
                <ul className="mt-6 space-y-2 border-t border-white/8 pt-6 text-sm text-zinc-400">
                  {edu.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400/70"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {edu.coursework?.length > 0 && (
                <div className="mt-6 border-t border-white/8 pt-5">
                  <div className="mb-3 flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] uppercase text-zinc-500">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Relevant Focus Areas</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {edu.coursework.map((course) => (
                      <span
                        key={course}
                        className="rounded-lg border border-white/10 bg-[#090b10] px-3 py-1.5 text-xs text-zinc-300"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
