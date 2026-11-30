'use client';

import { motion } from 'framer-motion';
import { Experience } from '@/types';

interface ExperienceCardProps {
  experience: Experience;
  isLast?: boolean;
}

export default function ExperienceCard({
  experience,
  isLast = false,
}: ExperienceCardProps) {
  const formatDate = (dateStr?: string | null) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric',
    });
  };

  const startDateFormatted = formatDate(experience.start_date);
  const endDateFormatted = experience.is_current
    ? 'Present'
    : formatDate(experience.end_date);

  return (
    <div className="relative pl-7 md:pl-8 group">
      {!isLast && (
        <div className="absolute left-[9px] top-5 bottom-0 w-px bg-[#B4532A]/30" />
      )}

      <div className="absolute left-0 top-1.5 w-[19px] h-[19px] rounded-full bg-[#F7F3E7] border-[2px] border-[#B4532A] flex items-center justify-center z-10 transition-transform duration-300 group-hover:scale-110">
        <div className="w-1.5 h-1.5 rounded-full bg-[#B4532A]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="bg-[#F7F3E7] border border-[#E8DDC9] hover:border-[#B4532A]/50 rounded-xl p-4 md:p-5 mb-6 transition-all duration-300"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <div>
            <h3 className="text-lg md:text-xl font-bold text-[#29251F] font-space-grotesk group-hover:text-[#B4532A] transition-colors">
              {experience.role}
            </h3>

            <p className="text-[#B4532A] font-mono text-xs md:text-sm mt-1 font-medium">
              @{experience.company}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#EFE7D8] border border-[#E8DDC9] text-[11px] font-mono text-[#665C50] self-start">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B4532A]" />
            {startDateFormatted} — {endDateFormatted}
          </div>
        </div>

        <p className="text-[#62594F] text-xs md:text-sm leading-relaxed font-inter whitespace-pre-line">
          {experience.description}
        </p>
      </motion.div>
    </div>
  );
}
