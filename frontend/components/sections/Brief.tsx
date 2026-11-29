
"use client";

import { motion } from "framer-motion";
import TypewriterText from "@/components/ui/TypewriterText";
import SocialLinks from "@/components/ui/SocialLinks";
import { SITE_CONFIG } from "@/lib/constants";
import { useSettings } from "@/hooks/useSettings";

const timeline = [
  {
    date: "2025",
    title: "Web development journey",
    href: "/journey/web-development",
    description:
      "Started my journey into web development, exploring programming, learning the fundamentals, and turning curiosity into practical skills.",
  },
  {
    date: "2025–2026",
    title: "Building real-world applications",
    href: "/journey/real-world-applications",
    description:
      "From business workflows to inventory management, I started building applications that solve practical problems and simplify everyday operations.",
  },
  {
    date: "2026–now",
    title: "Independent software developer",
    href: "/journey/software-development",
    description:
      "Designing and developing SaaS platforms, CRM systems, and marketplace applications with a focus on useful features, reliable architecture, and real-world solutions.",
  },
];

export default function Brief() {
  const { data: settings } = useSettings();

  const heroRoles = settings?.role_title?.trim()
    ? [settings.role_title.trim(), ...SITE_CONFIG.roles]
    : SITE_CONFIG.roles;

  return (
    <section
      id="brief"
      data-theme="dark"
      className="relative min-h-screen w-full overflow-x-hidden bg-[var(--color-background)] px-6 py-16 sm:px-10 lg:px-16 xl:px-20"
    >
      <motion.main
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="mx-auto w-full max-w-[90rem] translate-x-0 sm:translate-x-12 lg:translate-x-20 xl:translate-x-32"
      >
        {/* Introduction */}
        <header className="mb-9">
          <h1 className="font-space-grotesk text-4xl font-bold tracking-tight text-[#171717] sm:text-6xl lg:text-7xl">
            Hey, I'm Mamunur Rashid!
          </h1>

          <p className="mt-3 text-lg text-[#252525] sm:text-xl">
            <TypewriterText words={heroRoles} />
          </p>
        </header>

        {/* Career Timeline */}
        <section className="max-w-5xl">
          <h2 className="mb-6 text-xl font-bold text-[var(--color-text-primary)]">
            A brief timeline
          </h2>

          <div className="space-y-6">
            {timeline.map((item) => (
              <div
                key={item.date}
                className="grid grid-cols-1 gap-2 sm:grid-cols-[100px_1fr] sm:gap-5"
              >
                <span className="pt-1 font-mono text-sm text-[var(--color-text-secondary)]">
                  {item.date}
                </span>

                <p className="max-w-3xl text-[18px] leading-7 text-[var(--color-text-primary)]">
                  <a
                    href={item.href}
                    className="font-bold text-[#B4532A] underline decoration-[#B4532A]/60 underline-offset-4 transition-colors hover:opacity-75"
                  >
                    {item.title}
                  </a>
                  : {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Personal Introduction */}
        <section className="mt-9 max-w-4xl">
          <p className="text-base leading-8 text-[var(--color-text-primary)]">
            <a
              href="/about"
              className="font-bold text-[#B4532A] underline underline-offset-4"
            >
              Also
            </a>
            : Problem solver, lifelong learner, technology enthusiast,
            curious explorer, and someone who enjoys turning ideas into
            working products.
          </p>
        </section>

        {/* Social Links */}
        <div className="mt-10">
          <SocialLinks />
        </div>
      </motion.main>
    </section>
  );
}
