"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Mail,
  BookOpen,
  GitBranch,
  FileText,
  FolderKanban,
  Blocks,
  Code2,
  BriefcaseBusiness,
  UserRound,
  Menu,
  X,
} from "lucide-react";

const SECTIONS = [
  { id: "brief", label: "Brief", Icon: FileText },
  { id: "about", label: "About", Icon: UserRound },
  { id: "projects", label: "Work/Projects", Icon: FolderKanban },
  { id: "engineering", label: "Engineering", Icon: Blocks },
  { id: "skills", label: "Technical Expertise", Icon: Code2 },
  { id: "experience", label: "Experience", Icon: BriefcaseBusiness },
  { id: "contact", label: "Contact", Icon: Mail },
];

const ACCENT = "#B4532A";

function DeveloperLogo() {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <svg
        width="22"
        height="22"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="48" height="48" rx="13" fill="#171717" />

        <path
          d="M19 14L10 24L19 34"
          stroke="white"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <path
          d="M29 14L38 24L29 34"
          stroke="white"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <path
          d="M27 12L21 36"
          stroke={ACCENT}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>

      <span className="flex items-baseline whitespace-nowrap font-bold tracking-tight">
        <span className="text-[22px] leading-none text-[#171717]">
          mrmamun
        </span>
        <span
          className="text-[22px] leading-none"
          style={{ color: ACCENT }}
        >
          .dev
        </span>
      </span>
    </div>
  );
}

export default function Sidebar() {
  const [activeSection, setActiveSection] = useState("brief");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.portfolioTheme = "light";
    localStorage.removeItem("portfolio-theme");

    const sections = SECTIONS
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        root: null,
        rootMargin: "-15% 0px -65% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const navigateTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
    setMobileOpen(false);
  };

  return (
    <>
      <header className="portfolio-mobile-bar">
        <button
          type="button"
          className="portfolio-mobile-brand"
          onClick={() => navigateTo("brief")}
          aria-label="Go to home"
        >
          <DeveloperLogo />
        </button>

        <button
          type="button"
          className="portfolio-mobile-menu"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </header>

      {mobileOpen && (
        <button
          type="button"
          className="portfolio-mobile-overlay"
          onClick={() => setMobileOpen(false)}
          aria-label="Close navigation menu"
        />
      )}

    <aside className={`portfolio-sidebar ${mobileOpen ? "is-mobile-open" : ""}`}>
      <div className="portfolio-sidebar__inner">

        {/* Brand / Custom Developer Logo */}
        <div className="portfolio-sidebar__top">
          <button
            type="button"
            onClick={() => navigateTo("brief")}
            className="portfolio-sidebar__brand flex items-center justify-center"
            aria-label="Go to home section"
          >
            <DeveloperLogo />
          </button>

          <div className="portfolio-sidebar__actions self-center">
            <span
              className="portfolio-sidebar__status"
              title="Available for work"
            />
          </div>
        </div>

        {/* Introduction */}
        <div className="portfolio-sidebar__intro">
          I'm <strong>Mamunur Rashid RaiHan -</strong> Welcome to my{" "}
          <strong>
            <em className="portfolio-sidebar__intro-accent">
              corner of the web.
            </em>
          </strong>{" "}
          A place for my work, and the journey behind them.
        </div>

        {/* Navigation */}
        <nav
          className="portfolio-sidebar__nav"
          aria-label="Portfolio sections"
        >
          {SECTIONS.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => navigateTo(id)}
              className={`portfolio-sidebar__link ${
                activeSection === id ? "is-active" : ""
              }`}
              aria-current={
                activeSection === id ? "location" : undefined
              }
            >
              <Icon
                className="portfolio-sidebar__link-icon"
                aria-hidden="true"
              />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        {/* Bottom Links */}
        <div className="portfolio-sidebar__bottom">
          <div className="portfolio-sidebar__socials">
            <a
              href="mailto:mrmamun.web@gmail.com"
              aria-label="Email"
              title="Email"
            >
              <Mail size={24} />
            </a>

            <a
              href="https://github.com/mamun441998"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub"
            >
              <GitBranch size={24} />
            </a>

            <a
              href="https://www.linkedin.com/in/mrmamunweb/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05a3.75 3.75 0 0 1 3.37-1.85c3.6 0 4.26 2.37 4.26 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
              </svg>
            </a>

            <a
              href="https://www.facebook.com/devmamun.web"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              title="Facebook"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.95.93-1.95 1.88v2.26h3.32l-.53 3.49h-2.79V24C19.61 23.1 24 18.1 24 12.07Z" />
              </svg>
            </a>
          </div>

          <div className="portfolio-sidebar__quick-links">
            <Link href="/resume" onClick={() => setMobileOpen(false)}>
              <FileText size={22} /> Resume
            </Link>

            <Link href="/blog" onClick={() => setMobileOpen(false)}>
              <BookOpen size={22} /> Blog
            </Link>
          </div>
        </div>
      </div>
    </aside>
    </>
  );
}


