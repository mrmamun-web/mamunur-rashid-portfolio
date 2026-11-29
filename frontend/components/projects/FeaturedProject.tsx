import Link from "next/link";
import type { Project } from "@/data/projects";
import { ProjectIcon } from "./ProjectIcon";

type FeaturedProjectProps = {
  project: Project;
};

export default function FeaturedProject({ project }: FeaturedProjectProps) {
  return (
    <article className="flex w-full min-w-0 flex-col items-start gap-4 rounded-2xl border-0 bg-[#F1EAD5] px-7 py-6 min-[700px]:flex-row min-[700px]:items-center">
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white/40">
        <ProjectIcon name={project.icon} />
      </div>

      <div className="min-w-0 flex-1">
        <h2 className="font-space-grotesk text-sm font-semibold leading-tight text-[#B4532A]">
          {project.title}
        </h2>

        <p className="mt-1 line-clamp-2 text-sm leading-6 text-[#B4532A]">
          {project.description}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-5 text-xs font-semibold text-[#B4532A]">
          <Link href={`/projects/${project.slug}`} className="hover:underline">
            Article
          </Link>

          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
              Demo
            </a>
          )}

          {project.sourceUrl && (
            <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
              Source Code
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
