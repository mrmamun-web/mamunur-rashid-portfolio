"use client";

import { useState } from "react";
import { Mail, ArrowUp, ArrowUpRight } from "lucide-react";

const GithubIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Footer() {
  const [showEmail, setShowEmail] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim()) return;

    const subject = encodeURIComponent("Portfolio Email Signup");
    const body = encodeURIComponent(`Please add my email: ${email}`);

    window.location.href = `mailto:mrmamun.web@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <footer
      data-theme="light"
      className="relative w-full overflow-hidden border-t border-[#B5522B]/20 bg-[#F7F3E7] px-6 py-6 text-[#B5522B] sm:px-10 sm:py-8 lg:px-16 xl:px-20"
    >
      <div className="relative z-10 mx-auto flex w-full max-w-[90rem] flex-col items-start gap-4">

        {/* Email Signup and Back to Top */}
        <div className="relative flex w-full items-center justify-between sm:block">
          <button
            type="button"
            onClick={() => setShowEmail(!showEmail)}
            className="group inline-flex items-center gap-1.5 rounded-full bg-[#B5522B] px-3.5 py-2 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
          >
            <Mail size={16} />
            {showEmail ? "Close Email Signup" : "Email signup"}
            <ArrowUpRight
              size={15}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </button>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex w-fit items-center gap-1.5 text-xs font-semibold text-[#B5522B] transition-colors hover:opacity-70 sm:absolute sm:right-0 sm:top-0"
          >
            Back to top
            <ArrowUp size={14} />
          </button>
        </div>

        {/* Email Signup Form */}
        {showEmail && (
          <form
            onSubmit={handleSubmit}
            className="flex w-full max-w-md flex-col gap-2 sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="min-w-0 flex-1 rounded-xl border border-[#B5522B]/25 bg-white/60 px-4 py-3 text-sm text-[#333333] outline-none transition-colors placeholder:text-gray-500 focus:border-[#B5522B]"
            />

            <button
              type="submit"
              className="rounded-xl bg-[#B5522B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:opacity-85"
            >
              Subscribe
            </button>
          </form>
        )}

        {/* Social Links */}
        <div className="flex w-full flex-nowrap items-center gap-2 sm:gap-3">

          <a
            href="https://github.com/mamun441998"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#B5522B]/40 px-3 py-2 text-xs font-semibold text-[#B5522B] transition-all duration-300 hover:border-[#B5522B] hover:bg-[#B5522B] hover:text-white sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
          >
            <GithubIcon size={17} />
            <span>GitHub</span>
          </a>

          <a
            href="https://linkedin.com/in/mrmamunweb"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#B5522B]/40 px-3 py-2 text-xs font-semibold text-[#B5522B] transition-all duration-300 hover:border-[#B5522B] hover:bg-[#B5522B] hover:text-white sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
          >
            <LinkedinIcon size={17} />
            <span>LinkedIn</span>
          </a>

          <a
            href="mailto:mrmamun.web@gmail.com"
            aria-label="Email"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#B5522B]/40 px-3 py-2 text-xs font-semibold text-[#B5522B] transition-all duration-300 hover:border-[#B5522B] hover:bg-[#B5522B] hover:text-white sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
          >
            <Mail size={17} />
            <span>Email</span>
          </a>

        </div>

        {/* Copyright */}
        <p className="text-left font-mono text-[10px] text-[#8A7768]">
          {"\u00A9"} {new Date().getFullYear()} Mamunur Rashid. All rights reserved.
        </p>

      </div>
    </footer>
  );
}