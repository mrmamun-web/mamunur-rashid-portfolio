"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { FaGithub } from "react-icons/fa";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

import { PROJECTS } from "@/data/projects";
import type { Project } from "@/data/projects";
import ProjectFilters, { type ProjectFilter } from "@/components/projects/ProjectFilters";
import ProjectRow from "@/components/projects/ProjectRow";

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("all");

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      if (activeFilter === "all") return true;
      return project.categories.includes(activeFilter as Project["categories"][number]);
    });
  }, [activeFilter]);

  const visibleProjects = filteredProjects.slice(0, 6);

  return (
    <section
      id="projects"
      data-theme="light"
      className="relative w-full overflow-hidden bg-[#F7F3E7] px-5 py-8 text-[#171717] sm:px-8 md:py-12 lg:px-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 h-[420px] w-[420px] rounded-full bg-[#B12D6C]/[0.035] blur-[120px]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col">
        <div className="mb-6">
          <div className="flex items-center justify-between gap-3">
            <h1 className="flex items-center gap-3 font-space-grotesk text-2xl font-bold tracking-tight text-[#171717] sm:text-3xl">
              <FaGithub className="h-6 w-6 sm:h-7 sm:w-7" />
              Projects
            </h1>

            <Link
              href="/projects"
              className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#B4532A] bg-transparent px-3 py-1.5 text-xs font-semibold text-[#B4532A] transition-all duration-200 hover:bg-[#B4532A] hover:text-white sm:text-sm"
            >
              All Projects
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <p className="mt-2 font-inter text-sm leading-6 text-[#66645D] sm:text-base">
            Open-source projects I've worked on over the years.
          </p>
        </div>

        <div className="border-t border-[#171717]/10 pt-5">
          <div className="mb-5 flex justify-end">
            <ProjectFilters
              activeFilter={activeFilter}
              onChange={setActiveFilter}
            />
          </div>

          <motion.div
            layout
            className="grid grid-cols-2 items-stretch gap-3 sm:gap-5 lg:grid-cols-3"
          >
            {visibleProjects.length > 0 ? (
              visibleProjects.map((project, index) => (
                <motion.div
                  layout
                  key={project.slug}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.04 }}
                  className="flex min-w-0"
                >
                  <ProjectRow project={project} />
                </motion.div>
              ))
            ) : (
              <div className="col-span-full rounded-2xl border border-[#171717]/10 py-16 text-center">
                <p className="text-sm text-[#77746C]">
                  No projects found in this category.
                </p>
              </div>
            )}
          </motion.div>

          <div className="mt-6 flex items-center justify-between border-t border-[#171717]/10 pt-4">
            <span className="text-xs text-[#89857B]">
              Showing {visibleProjects.length} of {filteredProjects.length} projects
            </span>
            <span className="text-xs font-medium uppercase tracking-widest text-[#89857B]">
              Always building
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}



