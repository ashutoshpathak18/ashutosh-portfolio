import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, ImageOff } from 'lucide-react';
import { withBasePath } from '../utils/assetPath';

const STATUS_STYLES = {
  'In Development':
    'border-sky-400/35 bg-sky-500/12 text-sky-300',
  Completed:
    'border-emerald-400/35 bg-emerald-500/12 text-emerald-300',
  Prototype:
    'border-violet-400/35 bg-violet-500/12 text-violet-300',
};

export default function ProjectCard({ project, index, onViewDetails }) {
  const [imgError, setImgError] = useState(false);
  const statusClass =
    STATUS_STYLES[project.status] || 'border-white/15 bg-white/8 text-zinc-300';

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.42, delay: Math.min(index * 0.06, 0.24) }}
      className="card-surface group flex h-full flex-col overflow-hidden rounded-2xl"
    >
      {/* Thumbnail */}
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/6 bg-[#0b0e15]">
        {project.image && !imgError ? (
          <img
            src={withBasePath(project.image)}
            alt={project.imageAlt || project.title}
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-zinc-500">
            <ImageOff className="h-6 w-6" aria-hidden="true" />
            <span className="font-mono text-[11px]">Preview image unavailable</span>
          </div>
        )}

        {/* Top gradient scrim for badge legibility */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#090b10]/80 to-transparent"
          aria-hidden="true"
        />

        {/* Category & Status badges */}
        <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
          <span className="rounded-md border border-white/12 bg-[#090b10]/75 px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider uppercase text-zinc-300 backdrop-blur-md">
            {project.category}
          </span>
          <span
            className={`rounded-md border px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider uppercase backdrop-blur-md ${statusClass}`}
          >
            {project.status}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-semibold leading-snug tracking-tight text-zinc-100 transition-colors group-hover:text-white sm:text-xl">
          {project.title}
        </h3>

        {/* Problem Statement */}
        <div className="mt-3.5 rounded-xl border border-white/6 bg-white/[0.02] p-3.5">
          <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-violet-300">
            Problem Statement
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
            {project.problemStatement}
          </p>
        </div>

        {/* Description */}
        <p className="mt-4 text-sm leading-relaxed text-zinc-400">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/8 bg-[#090b10] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Row */}
        <div className="mt-auto pt-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-5">
          <div className="flex items-center gap-2">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-violet-400/40 hover:text-white"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            ) : (
              <span
                className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-lg border border-white/8 bg-white/[0.02] px-3 py-1.5 text-xs font-medium text-zinc-500"
                title="Repository link will be added in src/data/projects.js once published"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Repo Soon</span>
              </span>
            )}

            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-sky-400/40 hover:text-sky-200"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            ) : (
              <span
                className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-lg border border-white/8 bg-white/[0.02] px-3 py-1.5 text-xs font-medium text-zinc-500"
                title="Live demo link will be added in src/data/projects.js once deployed"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Demo Soon</span>
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onViewDetails(project)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-sky-400 transition-colors hover:text-sky-300"
          >
            <span>View Details</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
