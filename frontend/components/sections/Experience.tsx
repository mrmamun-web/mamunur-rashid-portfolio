'use client';

import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { fetcher } from '@/lib/api';
import { Experience as ExperienceType } from '@/types';
import ExperienceCard from '@/components/ui/ExperienceCard';
import { Terminal, ExternalLink } from 'lucide-react';

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        clipRule="evenodd"
      />
    </svg>
  );
}

interface ExtendedExperience extends ExperienceType {
  repo_url?: string;
}

function ExperienceSkeleton() {
  return (
    <div className="space-y-10">
      {[...Array(2)].map((_, i) => (
        <div key={i} className="relative pl-10 md:pl-16 animate-pulse">
          <div className="absolute left-0 top-5 w-5 h-5 rounded-full bg-[#B4532A]/15 border-4 border-[#F7F3E7]" />
          <div className="h-48 rounded-2xl bg-white/60 border border-[#DED5C5] p-6 space-y-5">
            <div className="h-5 w-1/3 rounded bg-[#DED5C5]" />
            <div className="h-3 w-full rounded bg-[#E9E2D5]" />
            <div className="h-3 w-2/3 rounded bg-[#E9E2D5]" />
          </div>
        </div>
      ))}
    </div>
  );
}

function TechnicalMotionCard({
  children,
  index,
  repoUrl,
}: {
  children: React.ReactNode;
  index: number;
  repoUrl?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration: 0.55,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative group"
    >
      <div className="relative bg-white/65 border border-[#DED5C5] rounded-2xl p-1 sm:p-2 shadow-[0_8px_30px_rgba(70,45,25,0.035)] hover:shadow-[0_12px_35px_rgba(70,45,25,0.08)] hover:border-[#B4532A]/40 transition-all duration-300">
        {repoUrl && (
          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="View Repository on GitHub"
            className="absolute top-4 right-4 z-20 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F7F3E7] border border-[#DED5C5] text-[#725D4B] text-[11px] font-medium hover:text-[#B4532A] hover:border-[#B4532A]/40 transition-colors"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Repository</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        )}

        {children}
      </div>
    </motion.div>
  );
}

export default function ExperienceSection() {
  const { data: apiExperiences = [], isLoading } = useQuery<ExtendedExperience[]>({
    queryKey: ['experiences'],
    queryFn: () => fetcher<ExtendedExperience[]>('/api/experiences/'),
  });

  const experiences = apiExperiences;

  return (
    <section
      id="experience"
      data-theme="light"
      className="relative w-full overflow-hidden bg-[#F7F3E7] text-[#30271F] pt-5 pb-10 sm:pt-6 sm:pb-12 px-5 sm:px-10 lg:px-16 flex flex-col justify-center snap-start"
    >
      {/* Subtle background decoration */}
      <div className="absolute top-20 right-0 w-72 h-72 rounded-full bg-[#B4532A]/[0.035] blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-72 h-72 rounded-full bg-[#B4532A]/[0.025] blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl w-full mx-auto">

        {/* Section Header */}
        <div className="mb-14 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-2 mb-4"
          >
            <span className="w-7 h-px bg-[#B4532A]" />
            <span className="text-[10px] sm:text-xs tracking-[0.22em] font-semibold text-[#B4532A] uppercase">
              Career Journey
            </span>
            <span className="w-7 h-px bg-[#B4532A]" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center text-2xl sm:text-3xl md:text-[34px] font-semibold tracking-tight font-space-grotesk text-[#30271F]"
          >
            Work <span className="text-[#B4532A]">Experience</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-center text-[#796B5C] mt-3 max-w-lg mx-auto text-xs sm:text-sm leading-7 font-inter"
          >
            A journey through the projects, experiences, and milestones that have shaped my professional growth.
          </motion.p>
        </div>

        {/* Timeline */}
        {isLoading && <ExperienceSkeleton />}

        {!isLoading && experiences.length > 0 && (
          <div className="relative w-full mt-4">

            {/* Connected Timeline */}
            <div className="absolute left-[9px] sm:left-[11px] top-5 bottom-8 w-px bg-[#B4532A]/25" />

            <div className="space-y-9 sm:space-y-12">
              {experiences.map((exp, index) => (
                <div
                  key={exp.id || index}
                  className="relative pl-9 sm:pl-12"
                >
                  {/* Milestone Node */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: index * 0.12 }}
                    className="absolute left-0 top-5 z-10 w-[19px] h-[19px] rounded-full bg-[#F7F3E7] border-[2px] border-[#B4532A] flex items-center justify-center"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B4532A]" />
                  </motion.div>

                  {/* Milestone Connector */}
                  <div className="absolute left-[19px] sm:left-[21px] top-[13px] w-5 sm:w-7 h-px bg-[#B4532A]/35" />

                  <TechnicalMotionCard
                    index={index}
                    repoUrl={exp.repo_url}
                  >
                    <ExperienceCard
                      experience={exp}
                      isLast={index === experiences.length - 1}
                    />
                  </TechnicalMotionCard>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && experiences.length === 0 && (
          <div className="text-center py-16 border border-dashed border-[#DED5C5] rounded-2xl">
            <Terminal className="w-7 h-7 text-[#B4532A]/60 mx-auto mb-3" />
            <p className="text-sm text-[#796B5C]">
              Professional experiences will appear here.
            </p>
          </div>
        )}

      </div>
    </section>
  );
}


