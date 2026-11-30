"use client";

import { motion } from "framer-motion";
const specs = [
  { label: "Location", value: "Dhaka, Bangladesh" },
  { label: "Experience", value: "2+ Years" },
  { label: "Focus", value: "Web Applications & SaaS" },
  { label: "Availability", value: "Open to opportunities" },
];

export default function About() {
return (
    <section
      id="about"
      data-theme="light"
      className="relative w-full overflow-hidden bg-[#F7F3E7] px-6 py-14 text-[#111111] sm:px-10 sm:py-16 lg:px-16"
    >
      <div className="mx-auto w-full max-w-[1180px]">

        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-2 flex items-center gap-4"
        >
        
        </motion.div>

        {/* Main Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-8 font-space-grotesk text-[clamp(30px,4.8vw,56px)] font-bold leading-[0.95] tracking-[-0.065em]"
        >
          A little about <span className="relative inline-block pb-2 text-[#B4532A] italic">
              me.
              <svg
                className="absolute -bottom-1 left-0 w-full"
                viewBox="0 0 120 12"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 8 C35 1 78 2 117 7"
                  stroke="#B4532A"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
        </motion.h2>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 items-center gap-12 min-[900px]:grid-cols-[5fr_6fr] min-[900px]:gap-[72px]">

          {/* Left: Biography */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="min-w-0"
          >
            <div className="overflow-hidden rounded-xl border border-[#B4532A]/25 bg-[#F2EBD5] p-5 font-mono text-[13px] leading-[1.9] sm:p-6 sm:text-sm">
              <div className="mb-3 flex items-center justify-between border-b border-[#B4532A]/20 pb-3">
                <span className="text-[#B4532A]">mamun.dev</span>
                <span className="text-xs text-[#777]">profile.ts</span>
              </div>
              <pre className="whitespace-pre-wrap text-[#333]">{`const engineer = {
  name: "Mamunur Rashid",
  role: "Software Engineer",
  focus: "Web Applications & SaaS",
  stack: ["Laravel", "Next.js", "PostgreSQL"],
};`}</pre>
            </div>

            <div className="mt-7">
              {specs.map((spec) => (
                <div
                  key={spec.label}
                  className="grid min-h-[40px] grid-cols-[0.85fr_1.15fr] items-center gap-3 border-b border-dashed border-[#111111]/25 py-2 text-sm sm:text-[15px]"
                >
                  <span className="font-semibold">{spec.label}</span>
                  <span className="text-[#444444]">{spec.value}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a
                href="#contact"
                className="inline-flex min-h-[40px] items-center justify-center rounded-full bg-[#B4532A] px-5 py-2 text-xs sm:text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#8F3F20] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B4532A]"
              >
                Let's Work Together <span className="ml-1 text-lg">?</span>
              </a>
              <a
                href="/resume"
                className="inline-flex min-h-[44px] items-center border-b border-[#111111] py-2 text-sm font-medium text-[#111111] transition-colors hover:border-[#B4532A] hover:text-[#B4532A]"
              >
                View Resume
              </a>
            </div>
          </motion.div>

          {/* Right: Engineering Diagram */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mx-auto w-full min-w-0 max-w-[540px]"
          >
            <svg
              viewBox="0 0 640 460"
              className="h-auto w-full overflow-visible"
              role="img"
              aria-labelledby="engineering-title engineering-desc"
            >
              <title id="engineering-title">
                My engineering philosophy
              </title>
              <desc id="engineering-desc">
                Software engineering connects building scalable systems,
                solving real problems, continuous learning and creating impact.
              </desc>

              {/* Connection Lines */}
              <g
                stroke="#B4532A"
                strokeWidth="2"
                strokeDasharray="8 8"
                opacity="0.75"
              >
                <path d="M195 102 L270 182" />
                <path d="M445 102 L370 182" />
                <path d="M195 358 L270 268" />
                <path d="M445 358 L370 268" />
              </g>

              {/* Top Left Node */}
              <rect
                x="30" y="38" width="165" height="64" rx="14"
                fill="#F8F1E5" stroke="#B4532A" strokeWidth="2"
              />
              <text
                x="112" y="62" textAnchor="middle"
                fill="#111111" fontSize="13" fontWeight="500"
              >
                <tspan x="110">Build</tspan>
                <tspan x="112" dy="18">Scalable Systems</tspan>
              </text>

              {/* Top Right Node */}
              <rect
                x="445" y="38" width="165" height="64" rx="14"
                fill="#F8F1E5" stroke="#B4532A" strokeWidth="2"
              />
              <text
                x="527" y="62" textAnchor="middle"
                fill="#111111" fontSize="15" fontWeight="500"
              >
                <tspan x="530">Solve Real</tspan>
                <tspan x="527" dy="18">Problems</tspan>
              </text>

              {/* Bottom Left Node */}
              <rect
                x="30" y="358" width="165" height="64" rx="14"
                fill="#F8F1E5" stroke="#B4532A" strokeWidth="2"
              />
              <text
                x="112" y="384" textAnchor="middle"
                fill="#111111" fontSize="15" fontWeight="500"
              >
                <tspan x="110">Keep Learning</tspan>
                <tspan x="112" dy="18">Always</tspan>
              </text>

              {/* Bottom Right Node */}
              <rect
                x="445" y="358" width="165" height="64" rx="14"
                fill="#F8F1E5" stroke="#B4532A" strokeWidth="2"
              />
              <text
                x="527" y="384" textAnchor="middle"
                fill="#111111" fontSize="15" fontWeight="500"
              >
                <tspan x="530">Create</tspan>
                <tspan x="527" dy="18">Impact</tspan>
              </text>

              {/* Center Node */}
              <rect
                x="235" y="182" width="170" height="86" rx="20"
                fill="#B4532A"
              />
              <text
                x="320" y="220" textAnchor="middle"
                fill="#FFFFFF" fontSize="20" fontWeight="700"
              >
                <tspan x="320">Software</tspan>
                <tspan x="320" dy="25">Engineer</tspan>
              </text>
            </svg>

            <p className="mt-3 text-center text-sm italic tracking-wide text-[#666666]">
              Turning ideas into meaningful impact.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Bottom Ticker */}
      <div className="relative mt-16 flex h-[46px] w-[110%] -translate-x-[5%] rotate-[-2deg] items-center justify-center bg-[#B4532A] sm:mt-20 sm:h-[64px] sm:w-[120%] sm:-translate-x-[8%]">
        <p className="whitespace-nowrap text-center text-[9px] font-semibold uppercase tracking-[0.16em] text-[#FFF8EF] sm:text-sm sm:tracking-[0.55em]">BUILD{" "}{'\u2022'}{" "}INNOVATE{" "}{'\u2022'}{" "}GROW{" "}{'\u2022'}{" "}CREATE{" "}{'\u2022'}{" "}BUILD{" "}{'\u2022'}{" "}INNOVATE{" "}{'\u2022'}{" "}GROW</p>
      </div>
    </section>
  );
}






