import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { projectCategories, projects } from '../data/projects';
import SectionHeader from './SectionHeader';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            index="03"
            eyebrow="Featured Projects"
            title="Selected work and active builds."
            description="Completed machine learning builds alongside active projects clearly marked In Development — all managed from src/data/projects.js."
          />

          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mb-12 flex flex-wrap gap-2"
          >
            {projectCategories.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-all ${
                    isSelected
                      ? 'border-violet-400/50 bg-violet-500/15 text-violet-100'
                      : 'border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/20 hover:text-zinc-200'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Grid */}
        {filteredProjects.length > 0 ? (
          <motion.div
            layout
            className="grid gap-6 md:grid-cols-2"
          >
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onViewDetails={setSelectedProject}
              />
            ))}
          </motion.div>
        ) : (
          <div className="card-surface rounded-2xl p-10 text-center text-sm text-zinc-400">
            No projects listed under <span className="text-zinc-200">{activeCategory}</span> yet.
          </div>
        )}
      </div>

      {/* Interactive Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
