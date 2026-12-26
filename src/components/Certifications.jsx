import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';
import {
  certifications,
  certificationsPlaceholder,
} from '../data/certifications';
import SectionHeader from './SectionHeader';

export default function Certifications() {
  const hasCerts = certifications.length > 0;

  return (
    <section id="certifications" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="07"
          eyebrow="Certifications"
          title="Verified courses and credentials."
          description="Only genuine earned certificates with verifiable issuers and dates are shown here."
        />

        {hasCerts ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert, idx) => (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="card-surface flex h-full flex-col rounded-2xl p-6"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/25 bg-violet-500/10 text-violet-300">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-sky-400">
                  {cert.provider}
                </p>
                <h3 className="mt-1.5 font-display text-base font-semibold leading-snug text-zinc-100">
                  {cert.title}
                </h3>
                {cert.date && (
                  <p className="mt-2 font-mono text-xs text-zinc-500">
                    Issued: {cert.date}
                  </p>
                )}
                {cert.credentialId && (
                  <p className="mt-1 font-mono text-[11px] text-zinc-500">
                    ID: {cert.credentialId}
                  </p>
                )}

                <div className="mt-auto pt-5">
                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 transition-colors hover:text-sky-300"
                    >
                      <span>View Certificate</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="font-mono text-[11px] text-zinc-500">
                      Verification link pending
                    </span>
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
            className="card-surface flex flex-col items-start gap-4 rounded-2xl border-dashed p-7 sm:flex-row sm:items-center sm:p-8"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-violet-500/25 bg-violet-500/10 text-violet-300">
              <Award className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-zinc-500">
                Editable Placeholder
              </span>
              <h3 className="mt-1 font-display text-lg font-semibold text-zinc-100">
                {certificationsPlaceholder.title}
              </h3>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-zinc-400">
                {certificationsPlaceholder.description}
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
