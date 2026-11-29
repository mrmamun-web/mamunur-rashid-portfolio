import Link from "next/link";
import { notFound } from "next/navigation";

const journeys = {
  "web-development": {
    period: "2025",
    title: "My Web Development Journey",
    subtitle: "From curiosity to writing my first lines of code.",
    overview:
      "My journey into web development began in 2025. What started as an interest in technology gradually became a serious commitment to learning how modern websites and applications are designed, developed, and maintained.",
    role: "Self-directed learner and aspiring software developer.",
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "Laravel", "React", "Next.js"],
    challenges: [
      {
        title: "Understanding the fundamentals",
        description:
          "Learning how frontend interfaces, backend logic, databases, and APIs work together. I focused on understanding the complete development process instead of only copying code.",
      },
      {
        title: "Moving from tutorials to projects",
        description:
          "Practiced applying new concepts in small projects, debugging errors, structuring code, and gradually becoming more comfortable solving problems independently.",
      },
      {
        title: "Learning modern development tools",
        description:
          "Started exploring frameworks, development environments, Git, and database fundamentals to build a stronger foundation.",
      },
    ],
    outcome:
      "Built a foundation in modern web development and developed an interest in creating complete, useful software applications.",
    learnings:
      "Consistency, problem-solving, understanding fundamentals, and learning by building.",
  },

  "real-world-applications": {
    period: "2025–2026",
    title: "Building Real-World Applications",
    subtitle: "Turning technical knowledge into practical software.",
    overview:
      "After learning the fundamentals, I shifted my focus towards building applications that address actual business needs. I started working with backend workflows, database relationships, authentication, reporting, and frontend experiences.",
    role: "Application developer — project-based development.",
    technologies: ["Laravel", "PHP", "React", "Next.js", "PostgreSQL", "Tailwind CSS"],
    challenges: [
      {
        title: "Managing complex business workflows",
        description:
          "Worked on organizing connected operations such as inventory, purchases, production, sales, and reporting into structured application workflows.",
      },
      {
        title: "Maintaining accurate inventory costs",
        description:
          "Explored FIFO-based inventory costing to track stock consumption and calculate costs more accurately instead of relying on a single fixed product price.",
      },
      {
        title: "Building reliable data-driven features",
        description:
          "Focused on database relationships, validation, consistent calculations, and making information easier to understand through dashboards and reports.",
      },
    ],
    outcome:
      "Gained practical experience designing connected application features, implementing business logic, and translating operational requirements into software.",
    learnings:
      "Real-world software requires more than a working interface. Data accuracy, business rules, maintainability, and user experience matter just as much.",
  },

  "software-development": {
    period: "2026–now",
    title: "Independent Software Development",
    subtitle: "Building practical digital products and business solutions.",
    overview:
      "My current focus is developing useful software products that help businesses manage operations, organize information, and improve everyday workflows. I enjoy working across frontend and backend systems and bringing complete ideas to life.",
    role: "Independent software developer.",
    technologies: ["Laravel", "Next.js", "React", "PostgreSQL", "REST APIs", "Tailwind CSS"],
    challenges: [
      {
        title: "Designing scalable application architecture",
        description:
          "Working towards clean backend structures, reusable components, maintainable code, and database designs that can support growing application requirements.",
      },
      {
        title: "Simplifying business operations",
        description:
          "Exploring solutions for CRM workflows, inventory management, business automation, and centralized management systems.",
      },
      {
        title: "Creating complete product experiences",
        description:
          "Combining responsive frontend interfaces, backend functionality, database operations, and clear user workflows into cohesive applications.",
      },
    ],
    outcome:
      "Continuing to develop my skills through practical projects while focusing on SaaS platforms, CRM systems, and marketplace applications.",
    learnings:
      "Build around real problems, keep systems maintainable, and make every feature serve a clear purpose.",
  },
};

type JourneySlug = keyof typeof journeys;

export default async function JourneyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const journey = journeys[slug as JourneySlug];

  if (!journey) notFound();

  return (
    <main className="portfolio-shell min-h-screen px-6 py-16 sm:px-10 lg:px-16">
      <div data-theme="light">
      <article className="mx-auto max-w-4xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-accent)] underline underline-offset-4 hover:text-[var(--color-accent)]"
        >
          ← Back to homepage
        </Link>

        <header className="mt-12 border-b border-[var(--color-border)] pb-9">
          <p className="font-mono text-sm text-[var(--color-text-secondary)]">
            {journey.period}
          </p>

          <h1 className="mt-4 font-space-grotesk text-4xl font-bold tracking-tight text-[var(--color-text-primary)] sm:text-5xl">
            {journey.title}
          </h1>

          <p className="mt-4 text-lg text-[var(--color-text-secondary)]">
            {journey.subtitle}
          </p>
        </header>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-[var(--color-text-primary)]">
            Overview
          </h2>
          <p className="mt-4 text-base leading-8 text-[var(--color-text-secondary)]">
            {journey.overview}
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-[var(--color-text-primary)]">
            My Role
          </h2>
          <p className="mt-4 leading-8 text-[var(--color-text-secondary)]">
            {journey.role}
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-[var(--color-text-primary)]">
            Technologies
          </h2>

          <div className="mt-4 flex flex-wrap gap-3">
            {journey.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-md border border-[var(--color-border)] px-3 py-2 text-sm text-[var(--color-text-primary)]"
              >
                {technology}
              </span>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-xl font-bold text-[var(--color-text-primary)]">
            Challenges & Problems I Worked On
          </h2>

          <div className="mt-6 space-y-8">
            {journey.challenges.map((challenge, index) => (
              <div key={challenge.title}>
                <h3 className="text-lg font-bold text-[var(--color-accent)]">
                  {index + 1}. {challenge.title}
                </h3>
                <p className="mt-2 leading-8 text-[var(--color-text-secondary)]">
                  {challenge.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-xl font-bold text-[var(--color-text-primary)]">
            Key Outcome
          </h2>
          <p className="mt-4 leading-8 text-[var(--color-text-secondary)]">
            {journey.outcome}
          </p>
        </section>

        <section className="mt-10 border-t border-[var(--color-border)] pt-8">
          <h2 className="text-xl font-bold text-[var(--color-text-primary)]">
            What I Learned
          </h2>
          <p className="mt-4 leading-8 text-[var(--color-text-secondary)]">
            {journey.learnings}
          </p>
        </section>

        <footer className="mt-14 border-t border-[var(--color-border)] pt-8">
          <Link
            href="/"
            className="font-bold text-[var(--color-accent)] underline underline-offset-4 hover:text-[var(--color-accent)]"
          >
            ← Explore more of my journey
          </Link>
        </footer>
      </article>
      </div>
    </main>
  );
}


