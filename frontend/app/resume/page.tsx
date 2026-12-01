
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Printer,
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  Globe,
  Briefcase,
  GraduationCap,
  Award,
  Layers,
  Code2,
  Sparkles,
  ZoomIn,
  ZoomOut,
  RotateCcw,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { SITE_CONFIG, RESUME_DATA } from "@/lib/constants";

type ResumeFilter = "all" | "experience" | "projects" | "skills";

export default function ResumePage() {
  const [filter, setFilter] = useState<ResumeFilter>("all");
  const [zoomLevel, setZoomLevel] = useState(1);

  // Print resume with all sections visible and zoom reset.
  const handlePrint = () => {
    const previousFilter = filter;
    const previousZoom = zoomLevel;
    const isMobile = window.matchMedia("(max-width: 767px)").matches;

    setFilter("all");
    setZoomLevel(1);

    window.setTimeout(() => {
      if (isMobile) {
        document.documentElement.classList.add("mobile-resume-print");
      }

      let cleanedUp = false;

      const cleanup = () => {
        if (cleanedUp) return;
        cleanedUp = true;

        document.documentElement.classList.remove("mobile-resume-print");
        setFilter(previousFilter);
        setZoomLevel(previousZoom);
        window.removeEventListener("afterprint", cleanup);
      };

      window.addEventListener("afterprint", cleanup);
      window.print();

      // Fallback cleanup for mobile browsers.
      window.setTimeout(cleanup, 30000);
    }, 300);
  };

  const handleZoomIn = () => {
    setZoomLevel((prev) => Math.min(Number((prev + 0.15).toFixed(2)), 1.6));
  };

  const handleZoomOut = () => {
    setZoomLevel((prev) => Math.max(Number((prev - 0.15).toFixed(2)), 0.6));
  };

  const handleResetZoom = () => {
    setZoomLevel(1);
  };

  return (
    <div className="min-h-screen bg-[#F7F3E7] text-black pt-12 md:pt-20 pb-10 md:pb-16 px-2 md:px-6 selection:bg-[#B4532A] selection:text-black print:p-0 print:m-0 print:bg-white print:text-black">

      {/* PRINT STYLES */}
      <style jsx global>{`
        @media print {
          @page {
            size: A4 portrait;
            margin: 0mm;
          }

          html,
          body {
            background: #F7F3E7 !important;
            color: #000000 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            width: 100% !important;
            height: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
            overflow: hidden !important;
            page-break-after: avoid !important;
          }

          /* Hide navigation and screen-only controls */
          nav,
          header:not(.print-header),
          .print-hide {
            display: none !important;
          }

          /* Reset zoom and transformations */
          .print-zoom-wrapper {
            transform: none !important;
            zoom: 1 !important;
            width: 100% !important;
            max-width: 100% !important;
          }

          /* A4 resume page configuration */
          .print-resume-card {
            transform: none !important;
            zoom: 1 !important;
            border: none !important;
            box-shadow: none !important;
            border-radius: 0 !important;
            width: 210mm !important;
            height: 297mm !important;
            min-height: 297mm !important;
            max-width: 210mm !important;
            max-height: 297mm !important;
            margin: 0 auto !important;
            padding: 10mm 12mm !important;
            background-color: #F7F3E7 !important;
            display: flex !important;
            flex-direction: column !important;
            justify-content: space-between !important;
            box-sizing: border-box !important;
            overflow: hidden !important;
            page-break-after: avoid !important;
            break-after: avoid !important;
          }

          /* Print header styling */
          .print-header {
            display: flex !important;
            background: #f3f4f6 !important;
            border: 1px solid #e5e7eb !important;
            padding: 12px 16px !important;
            border-radius: 12px !important;
            margin-bottom: 12px !important;
            align-items: center !important;
            justify-content: space-between !important;
          }

          .print-header h1 {
            color: #111827 !important;
            font-size: 26px !important;
            font-weight: 800 !important;
          }

          .print-header p {
            color: #B4532A !important;
            font-size: 13px !important;
            font-weight: 700 !important;
          }

          .print-contact-badge {
            background-color: #F7F3E7 !important;
            border: 1px solid #e5e7eb !important;
            color: #374151 !important;
            padding: 4px 8px !important;
            border-radius: 6px !important;
            font-size: 11px !important;
          }

          .print-icon-teal {
            color: #B4532A !important;
          }

          .print-resume-card h2 {
            color: #B4532A !important;
            font-size: 12px !important;
            font-weight: 800 !important;
            border-bottom: 1px solid #d1d5db !important;
            padding-bottom: 3px !important;
            margin-bottom: 8px !important;
            text-transform: uppercase !important;
          }

          .print-resume-card h3 {
            color: #111827 !important;
          }

          .print-resume-card p,
          .print-resume-card span,
          .print-resume-card li {
            color: #374151 !important;
          }

          .print-box-padding {
            background-color: #F7F3E7 !important;
            border: 1px solid #e5e7eb !important;
            padding: 8px 10px !important;
            border-radius: 8px !important;
          }

          .print-chip {
            background-color: #F1EAD5 !important;
            border: 1px solid #B4532A !important;
            color: #B4532A !important;
            font-size: 10px !important;
            padding: 2px 7px !important;
            border-radius: 4px !important;
          }

          /* Two-column print layout */
          .print-grid {
            display: grid !important;
            grid-template-columns: 58% 40% !important;
            gap: 2% !important;
            flex-grow: 1 !important;
          }

          .print-compact-gap {
            gap: 12px !important;
            display: flex !important;
            flex-direction: column !important;
            justify-content: flex-start !important;
          }

          .print-text-shrink {
            font-size: 10.5px !important;
            line-height: 1.4 !important;
          }

          .print-footer {
            border-top: 1px solid #e5e7eb !important;
            background: transparent !important;
            color: #6b7280 !important;
            padding-top: 8px !important;
            font-size: 10px !important;
            text-align: center !important;
            margin-top: auto !important;
          }
        }

        /* Mobile-only A4 print correction */
        @media print {
          html.mobile-resume-print .print-viewport {
            display: block !important;
            width: 210mm !important;
            min-width: 210mm !important;
            min-height: 0 !important;
            height: auto !important;
            overflow: visible !important;
            padding: 0 !important;
            margin: 0 !important;
          }

          html.mobile-resume-print .print-zoom-wrapper {
            display: block !important;
            width: 210mm !important;
            min-width: 210mm !important;
            max-width: 210mm !important;
            margin: 0 !important;
            transform: none !important;
          }

          html.mobile-resume-print .print-resume-card {
            width: 210mm !important;
            min-width: 210mm !important;
            max-width: 210mm !important;
            height: 297mm !important;
            min-height: 297mm !important;
            max-height: 297mm !important;
            box-sizing: border-box !important;
            margin: 0 !important;
            transform: none !important;
          }
        }
      `}</style>

      {/* CONTROL ACTION BAR */}
      <div className="max-w-4xl mx-auto mb-3 md:mb-6 flex flex-wrap items-center justify-between gap-3 md:gap-4 print-hide">

        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-black hover:text-[#B4532A] transition-colors group"
        >
          <ArrowLeft
            size={16}
            className="group-hover:-translate-x-1 transition-transform"
          />
          <span>Back to Portfolio</span>
        </Link>

        {/* ZOOM AND PRINT CONTROLS */}
        <div className="flex items-center gap-3">

          <div className="flex items-center gap-1 bg-[#F1EAD5] border border-[#B4532A]/20 rounded-full px-3 py-1 font-mono text-xs backdrop-blur-md">

            <button
              onClick={handleZoomOut}
              title="Zoom Out"
              aria-label="Zoom Out"
              className="p-1 hover:text-[#B4532A] transition-colors disabled:opacity-30 cursor-pointer"
              disabled={zoomLevel <= 0.6}
            >
              <ZoomOut size={16} />
            </button>

            <span className="px-2 text-black min-w-[50px] text-center font-bold">
              {Math.round(zoomLevel * 100)}%
            </span>

            <button
              onClick={handleZoomIn}
              title="Zoom In"
              aria-label="Zoom In"
              className="p-1 hover:text-[#B4532A] transition-colors disabled:opacity-30 cursor-pointer"
              disabled={zoomLevel >= 1.6}
            >
              <ZoomIn size={16} />
            </button>

            {zoomLevel !== 1 && (
              <button
                onClick={handleResetZoom}
                title="Reset Zoom"
                aria-label="Reset Zoom"
                className="p-1 ml-1 text-black hover:text-[#B4532A] transition-colors cursor-pointer"
              >
                <RotateCcw size={14} />
              </button>
            )}
          </div>

          {/* DOWNLOAD PDF / PRINT */}
          <button
            onClick={handlePrint}
            className="flex items-center justify-center gap-1.5 px-3 md:px-6 py-2 md:py-2.5 rounded-full bg-[#B4532A] text-white font-bold text-[10px] md:text-xs font-mono whitespace-nowrap shrink-0 hover:bg-[#A34825] transition-all cursor-pointer"
          >
            <Printer size={16} />
            <span>Download PDF / Print</span>
          </button>
        </div>
      </div>

      {/* CATEGORY FILTERS */}
      <div className="max-w-4xl mx-auto mb-3 md:mb-6 flex flex-wrap items-center justify-center gap-2 font-mono text-xs print-hide">

        {(["all", "experience", "projects", "skills"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-4 py-1.5 rounded-full capitalize transition-all cursor-pointer ${
              filter === tab
                ? "bg-[#B4532A] text-white font-bold scale-105"
                : "bg-transparent text-black hover:text-[#B4532A] border border-[#B4532A]/20 hover:border-[#B4532A]/40"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* RESUME VIEWPORT */}
      <div className="print-viewport w-full flex justify-center items-start overflow-x-auto py-1 md:py-4 min-h-[85vh]">

        {/* ZOOM WRAPPER */}
        <div
          style={{
            transform: `scale(${zoomLevel})`,
            transformOrigin: "top center",
            transition: "transform 0.15s ease-out",
          }}
          className="print-zoom-wrapper w-full max-w-4xl flex justify-center shrink-0"
        >
          <motion.main
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="print-resume-card w-full bg-[#F1EAD5] border-2 border-[#B4532A]/20 rounded-2xl overflow-hidden shadow-none relative flex flex-col justify-between"
          >

            {/* BACKGROUND GLOW */}
            <div className="absolute top-0 right-0 w-[350px] h-[350px] bg-[#B4532A]/5 blur-[120px] rounded-full pointer-events-none print-hide" />

            {/* RESUME HEADER */}
            <header className="print-header bg-[#F1EAD5] p-4 md:p-5 border-b border-[#B4532A]/20">
              <div className="flex items-center justify-between gap-4 w-full">

                {/* PERSONAL INFORMATION */}
                <div className="flex-1">

                  <div className="flex items-center gap-2 mb-1 print-hide">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#B4532A]/10 border border-[#B4532A]/30 text-[#B4532A] font-mono text-[10px] font-semibold">
                      <Sparkles size={11} />
                      {SITE_CONFIG.roles[0]}
                    </span>
                  </div>

                  <h1 className="text-2xl md:text-3xl font-extrabold text-black tracking-tight">
                    {SITE_CONFIG.name}
                  </h1>

                  <p className="text-[#B4532A] font-mono text-xs md:text-sm mt-0.5 font-semibold tracking-wide">
                    Software Engineer
                  </p>

                  {/* CONTACT INFORMATION */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-[10px] md:text-[11px] text-black mt-2.5 min-w-0">

                    <div className="print-contact-badge flex items-center gap-1.5 bg-[#F1EAD5] px-2 py-1 rounded-lg border border-[#B4532A]/20">
                      <Phone size={12} className="text-[#B4532A] print-icon-teal" />
                      <span className="font-medium">{SITE_CONFIG.phone}</span>
                    </div>

                    <div className="print-contact-badge flex items-center gap-1.5 bg-[#F1EAD5] px-2 py-1 rounded-lg border border-[#B4532A]/20">
                      <Mail size={12} className="text-[#B4532A] print-icon-teal" />
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="hover:text-[#B4532A] transition-colors font-medium break-all min-w-0"
                      >
                        {SITE_CONFIG.email}
                      </a>
                    </div>

                    <div className="print-contact-badge flex items-center gap-1.5 bg-[#F1EAD5] px-2 py-1 rounded-lg border border-[#B4532A]/20">
                      <MapPin size={12} className="text-[#B4532A] print-icon-teal" />
                      <span className="font-medium">{SITE_CONFIG.location}</span>
                    </div>

                    <div className="print-contact-badge flex items-center gap-1.5 bg-[#F1EAD5] px-2 py-1 rounded-lg border border-[#B4532A]/20">
                      <Globe size={12} className="text-[#B4532A] print-icon-teal" />
                      <span className="font-medium">{SITE_CONFIG.nationality}</span>
                    </div>
                  </div>
                </div>

                {/* PROFILE IMAGE */}
                <div className="relative shrink-0 w-24 h-24 md:w-28 md:h-28 rounded-xl overflow-hidden border-2 border-[#B4532A]/40 shadow-lg bg-[#F1EAD5] print:border-gray-300">
                  <Image
                    src="/Profile-Picture.png"
                    alt={SITE_CONFIG.name}
                    fill
                    sizes="(max-width: 768px) 96px, 112px"
                    className="object-cover"
                    priority
                  />
                </div>

              </div>
            </header>

            {/* MAIN CONTENT */}
            <div className="p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 print-grid print:p-0 flex-grow">

              {/* LEFT COLUMN */}
              <div className="lg:col-span-7 space-y-3.5 print-compact-gap">

                {/* EXECUTIVE SUMMARY */}
                {(filter === "all" || filter === "experience") && (
                  <section className="space-y-1">
                    <h2 className="text-xs font-mono uppercase tracking-widest text-[#B4532A] font-bold flex items-center gap-1.5 border-b border-[#B4532A]/20 pb-1">
                      <Code2 size={13} />
                      Executive Summary
                    </h2>

                    <p className="text-xs text-black leading-relaxed bg-[#F1EAD5] p-2.5 rounded-xl border border-[#B4532A]/20 print-box-padding print-text-shrink">
                      {RESUME_DATA.summary}
                    </p>
                  </section>
                )}

                {/* WORK EXPERIENCE */}
                {(filter === "all" || filter === "experience") && (
                  <section className="space-y-1.5">
                    <h2 className="text-xs font-mono uppercase tracking-widest text-[#B4532A] font-bold flex items-center gap-1.5 border-b border-[#B4532A]/20 pb-1">
                      <Briefcase size={13} />
                      Work Experience
                    </h2>

                    {RESUME_DATA.experience.map((exp, idx) => (
                      <div
                        key={idx}
                        className="space-y-1 bg-gradient-to-b from-white/[0.03] to-transparent p-2.5 rounded-xl border border-[#B4532A]/20 print-box-padding"
                      >
                        <div className="flex items-baseline justify-between gap-1">
                          <h3 className="text-xs font-bold text-black">
                            {exp.role}
                          </h3>

                          <span className="print-chip text-[10px] font-mono font-semibold text-[#B4532A] bg-[#B4532A]/10 px-2 py-0.5 rounded border border-[#B4532A]/20">
                            {exp.period}
                          </span>
                        </div>

                        <div className="text-[10px] font-mono text-black font-medium">
                          {exp.company} • {exp.location}
                        </div>

                        <ul className="mt-1 space-y-1 text-[11px] text-black">
                          {exp.points.map((pt, pIdx) => (
                            <li
                              key={pIdx}
                              className="flex items-start gap-1.5 leading-relaxed print-text-shrink"
                            >
                              <span className="text-[#B4532A] print-icon-teal font-bold">
                                •
                              </span>
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </section>
                )}

                {/* FEATURED PROJECTS */}
                {(filter === "all" || filter === "projects") && (
                  <section className="space-y-1.5">
                    <h2 className="text-xs font-mono uppercase tracking-widest text-[#B4532A] font-bold flex items-center gap-1.5 border-b border-[#B4532A]/20 pb-1">
                      <Layers size={13} />
                      Featured SaaS Projects
                    </h2>

                    {RESUME_DATA.projects.map((proj, idx) => (
                      <div
                        key={idx}
                        className="space-y-1 bg-[#F1EAD5] p-2.5 rounded-xl border border-[#B4532A]/20 print-box-padding"
                      >
                        <div className="flex items-baseline justify-between flex-wrap gap-1">
                          <h3 className="text-xs font-bold text-black flex items-center gap-1">
                            {proj.name}
                            <span className="text-[10px] font-normal text-black">
                              ({proj.subtitle})
                            </span>
                          </h3>

                          <span className="text-[10px] font-mono text-black font-medium">
                            {proj.period}
                          </span>
                        </div>

                        <p className="text-[11px] text-black leading-relaxed print-text-shrink">
                          {proj.description}
                        </p>

                        <div className="flex flex-wrap gap-1 pt-0.5">
                          {proj.highlights.map((h, hIdx) => (
                            <span
                              key={hIdx}
                              className="print-chip px-1.5 py-0.5 rounded bg-[#B4532A]/10 text-[#B4532A] text-[9px] font-mono font-medium border border-[#B4532A]/20"
                            >
                              {h}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </section>
                )}

                {/* PROGRAMMING LANGUAGES */}
                {(filter === "all" || filter === "skills") && (
                  <section className="space-y-1.5">
                    <h2 className="text-xs font-mono uppercase tracking-widest text-[#B4532A] font-bold flex items-center gap-1.5 border-b border-[#B4532A]/20 pb-1">
                      <Code2 size={13} />
                      Programming Languages
                    </h2>

                    <div className="grid grid-cols-2 gap-1.5 text-[10px]">
                      {RESUME_DATA.programmingLanguages.map((lang, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between bg-[#F1EAD5] p-2 rounded-lg border border-[#B4532A]/20 print-box-padding"
                        >
                          <span className="text-black font-semibold truncate pr-1">
                            {lang.name}
                          </span>

                          <div className="flex gap-1 shrink-0">
                            {[1, 2, 3, 4, 5].map((step) => (
                              <div
                                key={step}
                                className={`w-2 h-1.5 rounded-sm ${
                                  step <= lang.score
                                    ? "bg-[#B4532A] print:bg-[#B4532A]"
                                    : "bg-[#F1EAD5] print:bg-gray-200"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

              </div>

              {/* RIGHT COLUMN */}
              <div className="lg:col-span-5 space-y-3.5 print-compact-gap">

                {/* TECHNICAL STACK */}
                {(filter === "all" || filter === "skills") && (
                  <section className="space-y-1.5">
                    <h2 className="text-xs font-mono uppercase tracking-widest text-[#B4532A] font-bold flex items-center gap-1.5 border-b border-[#B4532A]/20 pb-1">
                      <Code2 size={13} />
                      Technical Stack
                    </h2>

                    <div className="flex flex-wrap gap-1.5">
                      {RESUME_DATA.technicalStack.map((tech, idx) => (
                        <span
                          key={idx}
                          className="print-chip px-2 py-0.5 rounded bg-[#F1EAD5] text-[9px] font-mono font-medium text-black border border-[#B4532A]/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </section>
                )}

                {/* ACHIEVEMENTS */}
                {(filter === "all" || filter === "experience") && (
                  <section className="space-y-1.5">
                    <h2 className="text-xs font-mono uppercase tracking-widest text-[#B4532A] font-bold flex items-center gap-1.5 border-b border-[#B4532A]/20 pb-1">
                      <Award size={13} />
                      Engineering Achievements
                    </h2>

                    <div className="space-y-1.5">
                      {RESUME_DATA.achievements.map((ach, idx) => (
                        <div
                          key={idx}
                          className="space-y-0.5 bg-[#F1EAD5] p-2 rounded-xl border border-[#B4532A]/20 print-box-padding"
                        >
                          <h3 className="text-[11px] font-bold text-black flex items-center gap-1">
                            <span className="text-[#B4532A] print-icon-teal">
                              ⚡
                            </span>
                            {ach.title}
                          </h3>

                          <p className="text-[10px] text-black leading-relaxed print-text-shrink">
                            {ach.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* EDUCATION */}
                {(filter === "all" || filter === "experience") && (
                  <section className="space-y-1.5">
                    <h2 className="text-xs font-mono uppercase tracking-widest text-[#B4532A] font-bold flex items-center gap-1.5 border-b border-[#B4532A]/20 pb-1">
                      <GraduationCap size={13} />
                      Education
                    </h2>

                    {RESUME_DATA.education.map((edu, idx) => (
                      <div
                        key={idx}
                        className="bg-[#F1EAD5] p-2 rounded-xl border border-[#B4532A]/20 print-box-padding"
                      >
                        <div className="flex justify-between items-baseline">
                          <h3 className="text-xs font-bold text-black">
                            {edu.degree}
                          </h3>

                          <span className="text-[9px] font-mono text-black font-medium">
                            {edu.period}
                          </span>
                        </div>

                        <p className="text-[10px] text-black font-medium mt-0.5">
                          {edu.institution} • {edu.location}
                        </p>
                      </div>
                    ))}
                  </section>
                )}

              </div>
            </div>

          </motion.main>
        </div>
      </div>
    </div>
  );
}
