import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

type ProjectRowProps = {
  project: Project;
};

export default function ProjectRow({ project }: ProjectRowProps) {
  return (
    <article className="flex h-[195px] w-full max-w-[485px] shrink-0 flex-col overflow-hidden rounded-2xl border-0 bg-[#F1EAD5] p-4">
      <h2 className="font-space-grotesk text-base font-bold leading-snug text-black">
        {project.title}
      </h2>

      <p className="mt-2 line-clamp-3 text-xs font-semibold leading-5 text-black">
        {project.description}
      </p>

      <div className="mt-2 flex flex-wrap gap-1">
        {project.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-white/45 px-2 py-0.5 text-[9px] font-bold text-black"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-auto flex items-center gap-4 border-t border-[#B4532A]/15 pt-2.5 text-[10px] font-semibold text-[#B4532A] sm:text-xs">
        <Link href={`/projects/${project.slug}`} className="inline-flex items-center gap-1 hover:underline">
          Article <ArrowUpRight className="h-3 w-3" />
        </Link>

        {project.demoUrl && (
          <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:underline">
            Demo <ArrowUpRight className="h-3 w-3" />
          </a>
        )}

        {project.sourceUrl && (
          <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:underline">
            Source <ArrowUpRight className="h-3 w-3" />
          </a>
        )}
      </div>
    </article>
  );
}


