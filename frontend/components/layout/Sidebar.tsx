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

function RobotMascot() {
  return (
    <div
      className="robot-mascot shrink-0 flex items-center justify-center"
      role="img"
      aria-label="Animated developer robot blinking and waving hello"
    >
      <svg
        viewBox="0 0 76 70"
        width="46"
        height="42"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Antenna */}
        <g className="robot-antenna">
          <path
            d="M32 18V9"
            stroke="#171717"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="32" cy="7" r="3.5" fill="#B4532A" />
          <animateTransform
            attributeName="transform"
            type="rotate"
            values="-12 32 18; 12 32 18; -12 32 18"
            dur="2s"
            repeatCount="indefinite"
          />
        </g>

        {/* Robot face */}
        <rect
          x="10"
          y="19"
          width="44"
          height="34"
          rx="11"
          fill="#F7F3E7"
          stroke="#171717"
          strokeWidth="2.5"
        />

        <path
          d="M10 30H5M54 30H59"
          stroke="#B4532A"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Native SVG eye blinking */}
        <g transform="translate(0 34)">
          <g>
            <animateTransform
              attributeName="transform"
              type="scale"
              values="1 1; 1 0.08; 1 1; 1 1"
              keyTimes="0; 0.04; 0.08; 1"
              dur="3.6s"
              repeatCount="indefinite"
            />
            <g transform="translate(0 -34)">
              <rect x="18" y="29" width="9" height="10" rx="4" fill="#B4532A" />
              <rect x="37" y="29" width="9" height="10" rx="4" fill="#B4532A" />
            </g>
          </g>
        </g>

        {/* Smile */}
        <path
          d="M27 45Q32 49 37 45"
          stroke="#171717"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Body */}
        <path
          d="M21 53V61H43V53"
          stroke="#171717"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <circle cx="32" cy="61" r="2.5" fill="#B4532A" />

        {/* Native SVG waving hand */}
        <g className="robot-wave-arm">
          <path
            d="M53 40C58 37 60 33 62 29"
            stroke="#171717"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M61 30L60 24M63 29L65 24M59 31L56 27"
            stroke="#B4532A"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <animateTransform
            attributeName="transform"
            type="rotate"
            values="0 53 40; -35 53 40; 12 53 40; -35 53 40; 12 53 40; -25 53 40; 0 53 40; 0 53 40"
            keyTimes="0; 0.08; 0.16; 0.24; 0.32; 0.4; 0.48; 1"
            dur="5s"
            repeatCount="indefinite"
          />
        </g>
      </svg>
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

          <div className="portfolio-sidebar__actions self-center flex items-center gap-2">
            <RobotMascot />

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
          <div className="portfolio-sidebar__socials" style={{ transform: "translateX(4px)" }}>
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
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577v-2.234c-3.338.726-4.043-1.416-4.043-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.73.083-.73 1.205.084 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.605-2.665-.3-5.467-1.334-5.467-5.93 0-1.31.468-2.38 1.236-3.22-.124-.303-.536-1.523.117-3.176 0 0 1.008-.322 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.552 3.297-1.23 3.297-1.23.655 1.653.243 2.873.12 3.176.77.84 1.233 1.91 1.233 3.22 0 4.61-2.807 5.625-5.48 5.92.43.37.814 1.102.814 2.222v3.293c0 .322.216.694.825.576C20.565 21.796 24 17.297 24 12 24 5.37 18.627 0 12 0Z" />
              </svg>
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



