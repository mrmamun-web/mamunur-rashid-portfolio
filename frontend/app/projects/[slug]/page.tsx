"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Database,
  ExternalLink,
  Layers3,
  Lightbulb,
  Server,
  Workflow,
} from "lucide-react";

import { PROJECTS } from "@/data/projects";
import { PROJECT_ARTICLES } from "@/data/projectArticles";

export default function ProjectCaseStudyPage() {
  const params = useParams();
  const slug = String(params?.slug ?? "");

  const project = PROJECTS.find((item) => item.slug === slug);
  const article = PROJECT_ARTICLES[slug];

  if (!project || !article) {
    return (
      <main className="min-h-screen bg-[#F7F3E7] flex flex-col items-center justify-center px-6 text-center">
        <h1 className="text-3xl font-bold text-black">
          Project Not Found
        </h1>
        <p className="mt-3 text-sm text-black">
          This project article is not available.
        </p>
        <Link href="/#projects" className="mt-6 text-[#B4532A] hover:underline">
          Back to Projects
        </Link>
      </main>
    );
  }

  const technologies = article.technologies;
  const sections = article.architecture;

  return (
    <main className="min-h-screen bg-[#F7F3E7] text-black px-5 sm:px-8 lg:px-16 pt-24 pb-20">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 right-0 w-[500px] h-[500px] rounded-full bg-[#B4532A]/[0.06] blur-[130px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto space-y-12">

        <nav className="flex items-center justify-between gap-4">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm text-black hover:text-[#B4532A] transition-colors"
          >
            <ArrowLeft size={17} />
            Back to Projects
          </Link>

          <span className="text-xs font-mono text-black uppercase tracking-widest">
            Project Case Study
          </span>
        </nav>

        <header className="border-b border-[var(--color-border)] pb-12 space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-[#B4532A]/10 text-[#B4532A] px-3 py-1 text-xs font-semibold">
              {article.status}
            </span>
            <span className="text-xs text-black">
              {project.categories.join(" / ").toUpperCase()}
            </span>
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-space-grotesk leading-tight">
              {article.title}
            </h1>
            <p className="text-base sm:text-lg text-[#B4532A] font-medium">
              {article.subtitle}
            </p>
          </div>

          <p className="max-w-3xl text-sm sm:text-base leading-8 text-black">
            {article.overview}
          </p>

          <div className="flex flex-wrap gap-3 pt-3">
            {article.demo && (
              <a
                href={article.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#B4532A] px-5 py-3 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
              >
                Live Demo <ExternalLink size={15} />
              </a>
            )}

            {article.github && (
              <a
                href={article.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-border)] px-5 py-3 text-sm font-semibold hover:border-[#B4532A] transition-colors"
              >
                Source Code <ArrowUpRight size={15} />
              </a>
            )}
          </div>
        </header>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <article className="rounded-2xl border border-[var(--color-border)] bg-[#F1EAD5] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3 text-[#B4532A]">
              <Lightbulb size={21} />
              <h2 className="text-lg font-bold">The Challenge</h2>
            </div>
            <p className="text-sm leading-8 text-black">
              {article.challenge}
            </p>
          </article>

          <article className="rounded-2xl border border-[var(--color-border)] bg-[#F1EAD5] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3 text-[#B4532A]">
              <Workflow size={21} />
              <h2 className="text-lg font-bold">My Solution</h2>
            </div>
            <p className="text-sm leading-8 text-black">
              {article.solution}
            </p>
          </article>
        </section>

        <section className="space-y-6">
          <div>
            <div className="flex items-center gap-2 text-[#B4532A] text-xs font-semibold uppercase tracking-widest">
              <Layers3 size={16} />
              Technology Stack
            </div>
            <h2 className="mt-2 text-2xl font-bold font-space-grotesk">
              Technologies & Tools
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-xl border border-[var(--color-border)] bg-[#F1EAD5] px-4 py-3 text-sm font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <div>
            <div className="flex items-center gap-2 text-[#B4532A] text-xs font-semibold uppercase tracking-widest">
              <Code2 size={16} />
              Project Capabilities
            </div>
            <h2 className="mt-2 text-2xl font-bold font-space-grotesk">
              Key Features
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {article.features.map((feature, index) => (
              <div
                key={feature}
                className="flex items-start gap-3 rounded-xl border border-[var(--color-border)] bg-[#F1EAD5] p-5"
              >
                <CheckCircle2 className="text-[#B4532A] shrink-0 mt-0.5" size={19} />
                <span className="text-sm leading-6">{feature}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <div>
            <div className="flex items-center gap-2 text-[#B4532A] text-xs font-semibold uppercase tracking-widest">
              <Server size={16} />
              System Design
            </div>
            <h2 className="mt-2 text-2xl font-bold font-space-grotesk">
              Application Architecture
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {sections.map((section, index) => {
              const Icon = [Layers3, Workflow, Database][index];

              return (
                <article
                  key={section.title}
                  className="rounded-2xl border border-[var(--color-border)] bg-[#F1EAD5] p-6 space-y-4"
                >
                  <div className="h-11 w-11 rounded-xl bg-[#B4532A]/10 flex items-center justify-center text-[#B4532A]">
                    <Icon size={22} />
                  </div>
                  <h3 className="font-bold">{section.title}</h3>
                  <p className="text-sm leading-7 text-black">
                    {section.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="space-y-6">
          <div>
            <div className="flex items-center gap-2 text-[#B4532A] text-xs font-semibold uppercase tracking-widest">
              <Lightbulb size={16} />
              Professional Growth
            </div>
            <h2 className="mt-2 text-2xl font-bold font-space-grotesk">
              Key Learnings
            </h2>
          </div>

          <div className="rounded-2xl border border-[var(--color-border)] bg-[#F1EAD5] p-6 sm:p-8">
            <div className="space-y-4">
              {article.learnings.map((learning) => (
                <div key={learning} className="flex items-start gap-3">
                  <CheckCircle2 className="text-[#B4532A] shrink-0 mt-0.5" size={18} />
                  <p className="text-sm leading-7 text-black">
                    {learning}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <footer className="border-t border-[var(--color-border)] pt-8 flex flex-wrap justify-between items-center gap-5">
          <div>
            <h2 className="text-lg font-bold">Explore More Projects</h2>
            <p className="text-sm text-black mt-1">
              Discover more of my development work and experience.
            </p>
          </div>

          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-xl bg-[#B4532A] px-5 py-3 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
          >
            All Projects <ArrowUpRight size={16} />
          </Link>
        </footer>

      </div>
    </main>
  );
}



