import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CalendarClock,
  CheckCircle2,
  ExternalLink,
  Github,
  X,
} from 'lucide-react';
import { withBasePath } from '../utils/assetPath';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#04060a]/80 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/12 bg-[#0e1118] shadow-2xl"
          >
            {/* Header Image */}
            <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/8 bg-[#090b10]">
              {project.image && (
                <img
                  src={withBasePath(project.image)}
                  alt={project.imageAlt || project.title}
                  className="h-full w-full object-cover"
                />
              )}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0e1118] via-transparent to-[#090b10]/50"
                aria-hidden="true"
              />

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#090b10]/80 text-zinc-200 backdrop-blur-md transition-colors hover:border-white/30 hover:text-white"
              >
                <X className="h-4.5 w-4.5" />
              </button>

              <div className="absolute bottom-4 left-6 flex flex-wrap items-center gap-2">
                <span className="rounded-md border border-white/14 bg-[#090b10]/80 px-2.5 py-1 font-mono text-[10px] tracking-wider uppercase text-zinc-200 backdrop-blur-md">
                  {project.category}
                </span>
                <span
                  className={`rounded-md border px-2.5 py-1 font-mono text-[10px] tracking-wider uppercase backdrop-blur-md ${
                    project.status === 'Completed'
                      ? 'border-emerald-400/35 bg-emerald-500/15 text-emerald-200'
                      : project.status === 'Prototype'
                      ? 'border-violet-400/35 bg-violet-500/15 text-violet-200'
                      : 'border-sky-400/35 bg-sky-500/15 text-sky-200'
                  }`}
                >
                  {project.status}
                </span>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8">
              <h3
                id="project-modal-title"
                className="font-display text-2xl font-semibold tracking-tight text-zinc-100"
              >
                {project.title}
              </h3>

              {project.timeline && (
                <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-zinc-500">
                  <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{project.timeline}</span>
                </p>
              )}

              <div className="mt-6 rounded-xl border border-violet-500/20 bg-violet-500/[0.05] p-4">
                <h4 className="font-mono text-[11px] tracking-[0.14em] uppercase text-violet-300">
                  Problem Statement
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
                  {project.problemStatement}
                </p>
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-[11px] tracking-[0.14em] uppercase text-zinc-400">
                  Overview
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  {project.description}
                </p>
              </div>

              {project.highlights?.length > 0 && (
                <div className="mt-6">
                  <h4 className="font-mono text-[11px] tracking-[0.14em] uppercase text-zinc-400">
                    {project.status === 'In Development'
                      ? 'Scope & Planned Implementation'
                      : 'Key Highlights'}
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {project.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-zinc-300"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-6">
                <h4 className="font-mono text-[11px] tracking-[0.14em] uppercase text-zinc-400">
                  Technologies
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-[#090b10] px-3 py-1 font-mono text-xs text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer Actions */}
              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/8 pt-6">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 rounded-xl bg-zinc-100 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-white"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>View Repository</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-zinc-400">
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub link pending — update in src/data/projects.js</span>
                  </span>
                )}

                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 rounded-xl border border-sky-400/40 bg-sky-500/12 px-4 py-2.5 text-sm font-medium text-sky-200 transition-colors hover:bg-sky-500/20"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Open Live Demo</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
