import { motion } from 'framer-motion';

export default function SectionHeader({ index, eyebrow, title, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="mb-12 max-w-2xl"
    >
      <div className="mb-3 flex items-center gap-3 font-mono text-xs tracking-[0.16em] uppercase text-sky-400">
        {index && <span className="text-violet-400">{index}</span>}
        {index && <span className="h-px w-6 bg-zinc-700" aria-hidden="true" />}
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-zinc-400">
          {description}
        </p>
      )}
    </motion.div>
  );
}
