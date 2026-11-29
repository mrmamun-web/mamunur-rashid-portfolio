'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import { PROJECTS } from '@/data/projects';
import { ProjectIcon, ProjectLinkIcon } from '@/components/projects/ProjectIcon';
import ProjectRow from '@/components/projects/ProjectRow';

type ProjectFilter = 'all' | 'saas' | 'web' | 'ai';

const FILTERS: { label: string; value: ProjectFilter }[] = [
  { label: 'All', value: 'all' },
  { label: 'SaaS', value: 'saas' },
  { label: 'Web apps', value: 'web' },
  { label: 'AI', value: 'ai' },
];

export default function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>('all');

  const featuredProject = PROJECTS.find((project) => project.featured);

  const filteredProjects = PROJECTS.filter((project) => {
    if (project.featured) return false;

    return filter === 'all' || project.categories.includes(filter);
  });

  return (
    <section
      id="projects"
      className="w-full min-h-screen bg-[#F7F3E8] text-[#1A1A1A] py-16 sm:py-20 px-5 sm:px-8"
    >
      <div className="max-w-[1040px] mx-auto">

        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-8">

          <div className="max-w-xl">
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="font-space-grotesk text-4xl sm:text-5xl md:text-[3.4rem] leading-[1.05] font-bold tracking-tight"
            >
              Projects
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="mt-3 text-sm sm:text-base leading-relaxed text-[#5C5C57] max-w-[46ch] font-inter"
            >
              Real products I have designed and built, from multi-tenant SaaS
              to AI tools. Each one has a full case study.
            </motion.p>
          </div>

          {/* Category Filters */}
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter projects"
          >
            {FILTERS.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => setFilter(item.value)}
                aria-pressed={filter === item.value}
                className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-all duration-200 cursor-pointer ${
                  filter === item.value
                    ? 'bg-[#2D5E4F] border-[#2D5E4F] text-white'
                    : 'bg-transparent border-[#D6CFBF] text-[#1A1A1A] hover:border-[#2D5E4F]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </header>

        {/* Featured Project */}
        {featuredProject && (
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-[1.15fr_0.85fr] bg-[#2D5E4F] text-white rounded-[20px] overflow-hidden mb-7"
          >
            {/* Featured Main Content */}
            <div className="p-6 sm:p-9 md:p-10">

              <div className="w-[52px] h-[52px] rounded-[14px] bg-white/15 flex items-center justify-center mb-6">
                <ProjectIcon name={featuredProject.icon} />
              </div>

              <h3 className="font-space-grotesk text-3xl font-bold tracking-tight mb-2">
                {featuredProject.title}
              </h3>

              <p className="text-sm sm:text-base leading-relaxed text-white/90 max-w-[44ch] mb-6">
                {featuredProject.description}
              </p>

              {/* Technology Tags */}
              <div className="flex flex-wrap gap-2 mb-7">
                {featuredProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs sm:text-sm border border-white/35 text-white rounded-md px-2.5 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Project Links */}
              <div className="flex flex-wrap items-center gap-2">

                <Link
                  href={`/projects/${featuredProject.slug}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white text-[#2D5E4F] text-sm font-semibold hover:bg-white/90 transition-colors"
                >
                  <ProjectLinkIcon type="case-study" />
                  Read case study
                </Link>

                {featuredProject.demoUrl && (
                  <a
                    href={featuredProject.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-2.5 rounded-lg text-white text-sm font-semibold hover:bg-white/15 transition-colors"
                  >
                    <ProjectLinkIcon type="demo" />
                    Live demo
                  </a>
                )}

                {featuredProject.sourceUrl && (
                  <a
                    href={featuredProject.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-2.5 rounded-lg text-white text-sm font-semibold hover:bg-white/15 transition-colors"
                  >
                    <ProjectLinkIcon type="source" />
                    Source
                  </a>
                )}
              </div>
            </div>

            {/* Featured Highlights */}
            <div className="bg-black/15 p-7 sm:p-9 md:p-10 flex flex-col justify-center gap-5">
              {featuredProject.highlights?.map((highlight) => (
                <div key={highlight} className="flex items-start gap-3">
                  <div className="shrink-0 mt-1 text-white">
                    <ProjectLinkIcon type="case-study" />
                  </div>

                  <p className="text-sm sm:text-[15px] leading-relaxed text-white/95">
                    {highlight}
                  </p>
                </div>
              ))}
            </div>
          </motion.article>
        )}

        {/* Other Projects */}
        <section aria-label="More projects" className="grid gap-3.5">

          <AnimatePresence mode="popLayout" initial={false}>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <ProjectRow project={project} />
              </motion.div>
            ))}
          </AnimatePresence>

        </section>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <p className="text-center py-12 text-[#5C5C57] text-sm">
            No projects found for the selected category.
          </p>
        )}

      </div>
    </section>
  );
}
