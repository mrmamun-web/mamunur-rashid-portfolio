'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  SKILL_LAYERS,
  devicon,
  type Skill,
  type SkillLayer,
} from '@/lib/data/technicalSkills';

const ACC = '#B4532A';

function SkillChip({ skill }: { skill: Skill }) {
  const iconUrl = skill.icon
    ? devicon(skill.icon.slug, skill.icon.variant)
    : null;

  return (
    <motion.div
      whileHover={{ y: -2, scale: 1.03 }}
      transition={{ duration: 0.16 }}
      className="inline-flex max-w-full items-center gap-1.5 rounded-md border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-2.5 py-1 transition-colors hover:border-[#B4532A]/60"
    >
      {iconUrl ? (
        <Image
          src={iconUrl}
          alt={skill.name}
          width={15}
          height={15}
          unoptimized
          className="h-[15px] w-[15px] shrink-0 object-contain"
        />
      ) : (
        <span
          aria-hidden="true"
          className="flex h-[15px] w-[15px] shrink-0 items-center justify-center rounded bg-[#B4532A]/10 font-mono text-[9px] font-bold text-[#B4532A]"
        >
          {'</>'}
        </span>
      )}

      <span className="truncate text-xs font-medium text-[var(--color-text-primary)]">
        {skill.name}
      </span>
    </motion.div>
  );
}

function PipelineConnector({
  label,
  delay = 0,
}: {
  label: string;
  delay?: number;
}) {
  return (
    <div
      className="flex flex-col items-center justify-center py-2 lg:w-14 lg:shrink-0 lg:py-0"
      aria-hidden="true"
    >
      {/* Mobile Vertical Line */}
      <div className="flex flex-col items-center lg:hidden">
        <div className="h-5 w-px bg-[#B4532A]" />
        <span className="my-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-[#B4532A]">
          {label}
        </span>
        <div className="h-5 w-px bg-[#B4532A]" />
      </div>

      {/* Desktop Horizontal Animated Pipeline */}
      <div className="hidden w-full flex-col items-center lg:flex">
        <span className="mb-1 font-mono text-[8px] font-semibold uppercase tracking-widest text-[#B4532A]">
          {label}
        </span>

        <svg width="56" height="16" viewBox="0 0 56 16" fill="none">
          <path
            d="M4 8H52"
            stroke="var(--color-border)"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          <motion.path
            d="M4 8H52"
            stroke={ACC}
            strokeWidth="1.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, delay }}
          />
          <path
            d="M8 4.5L3.5 8L8 11.5"
            stroke={ACC}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M48 4.5L52.5 8L48 11.5"
            stroke={ACC}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}

function BlueprintNode({
  layer,
  nodeIndex,
  tag,
  accentBorder = false,
  className = '',
}: {
  layer: SkillLayer;
  nodeIndex: number;
  tag: string;
  accentBorder?: boolean;
  className?: string;
}) {
  const num = String(nodeIndex).padStart(2, '0');
  const skills = Array.isArray(layer.skills) ? layer.skills : [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.4, delay: (nodeIndex - 1) * 0.07 }}
      className={`group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-xl border bg-[var(--color-surface)] p-4 transition-all duration-300 hover:border-[#B4532A]/60 hover:shadow-md ${
        accentBorder
          ? 'border-[#B4532A]/45'
          : 'border-[var(--color-border)]'
      } ${className}`}
    >
      <div>
        <div className="mb-2 flex items-center justify-between gap-2 border-b border-[var(--color-border)]/70 pb-2">
          <div className="flex min-w-0 items-center gap-2">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#B4532A]" />
            <span className="truncate font-mono text-[10px] font-semibold uppercase tracking-widest text-[#B4532A]">
              {num} // {tag}
            </span>
          </div>

          <span className="shrink-0 font-mono text-[10px] text-[var(--color-text-secondary)]">
            [{skills.length}]
          </span>
        </div>

        <h3 className="font-space-grotesk text-base font-bold text-[var(--color-text-primary)] sm:text-lg">
          {layer.title}
        </h3>

        <p className="mt-0.5 mb-3 text-xs leading-relaxed text-[var(--color-text-secondary)]">
          {layer.role}
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {skills.map((skill, idx) => (
          <SkillChip key={skill.name || `${layer.id}-${idx}`} skill={skill} />
        ))}
      </div>

      <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#B4532A] transition-all duration-300 group-hover:w-full" />
    </motion.div>
  );
}

const FALLBACK_LAYER: SkillLayer = {
  id: 'engineering',
  title: '',
  role: '',
  color: '#B4532A',
  skills: [],
};

export default function TechnicalExpertise() {
  const getLayer = (id: SkillLayer['id']): SkillLayer =>
    SKILL_LAYERS.find((item) => item.id === id) ?? { ...FALLBACK_LAYER, id };

  const engineering = getLayer('engineering');
  const frontend = getLayer('frontend');
  const backend = getLayer('backend');
  const database = getLayer('database');
  const tools = getLayer('tools');

  return (
    <section
      id="skills"
      data-theme="light"
      className="relative w-full overflow-hidden bg-[var(--sec-bg)] px-5 py-12 text-[var(--color-text-primary)] sm:px-8 sm:py-14 lg:px-12"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-10 flex flex-col items-center space-y-2.5 text-center">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 'some' }}
            className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#B4532A]"
          >
            TECHNICAL ARCHITECTURE
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45 }}
            className="font-space-grotesk text-3xl font-bold tracking-tight sm:text-4xl"
          >
            Technical <span className="text-[#B4532A]">Expertise</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="max-w-xl font-inter text-xs leading-6 text-[var(--color-text-secondary)] sm:text-sm"
          >
            The technologies, tools, and engineering principles
            I use to design and build scalable digital products.
          </motion.p>
        </div>

        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)]/40 p-4 sm:p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border)] pb-3">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#B4532A]" />
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--color-text-primary)]">
                SYSTEM_TOPOLOGY // END-TO-END STACK
              </span>
            </div>

            <span className="font-mono text-[10px] tracking-wider text-[var(--color-text-secondary)]">
              CLIENT ⇄ API ⇄ DATA LAYER
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-3">
              <BlueprintNode
                layer={engineering}
                nodeIndex={1}
                tag="CORE"
                accentBorder
                className="h-full"
              />
            </div>

            <div className="flex min-w-0 flex-col gap-4 lg:col-span-9">
              <div className="flex min-w-0 flex-col lg:flex-row lg:items-stretch">
                <div className="min-w-0 flex-1">
                  <BlueprintNode
                    layer={frontend}
                    nodeIndex={2}
                    tag="CLIENT"
                    className="h-full"
                  />
                </div>

                <PipelineConnector label="HTTP/JSON" delay={0.15} />

                <div className="min-w-0 flex-1">
                  <BlueprintNode
                    layer={backend}
                    nodeIndex={3}
                    tag="SERVER"
                    className="h-full"
                  />
                </div>

                <PipelineConnector label="QUERY" delay={0.3} />

                <div className="min-w-0 flex-1">
                  <BlueprintNode
                    layer={database}
                    nodeIndex={4}
                    tag="STORAGE"
                    className="h-full"
                  />
                </div>
              </div>

              <BlueprintNode
                layer={tools}
                nodeIndex={5}
                tag="INFRA & WORKFLOW"
                accentBorder
              />
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 'some' }}
          className="mt-8 flex items-center justify-center gap-3"
        >
        </motion.div>
      </div>
    </section>
  );
}