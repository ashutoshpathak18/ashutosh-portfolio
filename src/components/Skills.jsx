import { motion } from 'framer-motion';
import {
  BarChart3,
  BrainCircuit,
  Code2,
  Database,
  Server,
} from 'lucide-react';
import { skillCategories } from '../data/skills';
import SectionHeader from './SectionHeader';

const ICON_MAP = {
  code: Code2,
  chart: BarChart3,
  brain: BrainCircuit,
  server: Server,
  database: Database,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative border-t border-white/6 bg-[#0b0e14]/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          eyebrow="Technical Skills"
          title="Tools and technologies I work with."
          description="Focused strictly on verified languages, libraries, and frameworks — no arbitrary percentage bars."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, idx) => {
            const Icon = ICON_MAP[category.icon] || Code2;
            const isWide = idx === 0 && skillCategories.length % 3 === 2;

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, delay: idx * 0.05 }}
                className={`card-surface rounded-2xl p-6 ${
                  isWide ? 'lg:col-span-2' : ''
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-400/10 text-sky-300">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-zinc-100">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-500">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-[#090b10] px-3 py-1.5 font-mono text-xs font-medium text-zinc-200 transition-colors hover:border-violet-400/40 hover:text-violet-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
