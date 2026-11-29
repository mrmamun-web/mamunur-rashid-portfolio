'use client';

import { useRef, useState, type ComponentType, type KeyboardEvent, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Layers,
  Code2,
  Database,
  Bug,
  ArrowUpRight,
  Terminal,
  Workflow,
  ShoppingCart,
} from 'lucide-react';

interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  icon: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
  features: string[];
  techStack: string[];
}

const INK = 'var(--color-text-primary)';
const SOFT = 'var(--color-text-secondary)';
const PANEL = 'var(--color-surface)';
const ACC = '#B4532A';
const ON_ACC = '#081419';
const WARM = '#f2a33a';

function Box({
  x, y, w, h, label, filled = false,
}: {
  x: number; y: number; w: number; h: number; label: string; filled?: boolean;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10}
        fill={filled ? ACC : PANEL}
        stroke={filled ? 'none' : SOFT} strokeWidth={1.5} />
      <text x={x + w / 2} y={y + h / 2 + 5}
        textAnchor="middle" fontSize="13" fontWeight="600"
        fill={filled ? ON_ACC : INK}>{label}</text>
    </g>
  );
}

function Frame({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 560 220" role="img" aria-label={label}
      className="block w-full h-auto max-h-40">
      {children}
    </svg>
  );
}

function ArchitectureDiagram() {
  return (
    <Frame label="SaaS application architecture with frontend, API, backend and database">
      <path d="M124 110H224M336 110H386V46H436M386 110V174H436"
        stroke={SOFT} strokeWidth={1.5} fill="none" />
      <path d="M492 78V142" stroke={ACC} strokeWidth={1.5}
        strokeDasharray="5 5" fill="none" />
      <Box x={12} y={78} w={112} h={64} label="Frontend" />
      <Box x={224} y={78} w={112} h={64} label="API" filled />
      <Box x={436} y={14} w={112} h={64} label="Backend" />
      <Box x={436} y={142} w={112} h={64} label="Database" />
      <circle cx={174} cy={110} r={5} fill={ACC} />
      <circle cx={386} cy={110} r={5} fill={WARM} />
    </Frame>
  );
}

function PracticesDiagram() {
  return (
    <Frame label="Reusable components organized into a maintainable application">
      <Box x={40} y={24} w={150} h={44} label="Components" filled />
      <Box x={40} y={80} w={150} h={44} label="Business Logic" />
      <Box x={40} y={136} w={150} h={44} label="Services" />
      <path d="M190 46H290M190 102H290M190 158H290"
        stroke={ACC} strokeWidth={1.5} strokeDasharray="5 5" fill="none" />
      <rect x={290} y={24} width={230} height={156} rx={12}
        fill={PANEL} stroke={SOFT} strokeWidth={1.5} />
      <rect x={308} y={42} width={194} height={26} rx={6} fill={ACC} />
      <rect x={308} y={80} width={194} height={26} rx={6}
        fill="none" stroke={SOFT} strokeWidth={1.5} />
      <rect x={308} y={118} width={194} height={46} rx={6}
        fill="none" stroke={SOFT} strokeWidth={1.5} />
      <text x={405} y={206} textAnchor="middle" fontSize="13"
        fontWeight="600" fill={INK}>Built once, reused everywhere</text>
    </Frame>
  );
}

function Table({ x, name }: { x: number; name: string }) {
  return (
    <g>
      <rect x={x} y={30} width={120} height={86} rx={8}
        fill={PANEL} stroke={SOFT} strokeWidth={1.5} />
      <path d={`M${x} 56H${x + 120}V38a8 8 0 00-8-8H${x + 8}a8 8 0 00-8 8z`}
        fill={ACC} />
      <text x={x + 60} y={48} textAnchor="middle" fontSize="13"
        fontWeight="600" fill={ON_ACC}>{name}</text>
      <path d={`M${x + 14} 76H${x + 106}M${x + 14} 94H${x + 80}`}
        stroke={SOFT} strokeWidth={1.5} opacity={0.5} />
    </g>
  );
}

function BackendDiagram() {
  return (
    <Frame label="Related database tables protected by authentication and authorization">
      <path d="M140 86H220M340 86H420"
        stroke={SOFT} strokeWidth={1.5} fill="none" />
      <Table x={20} name="users" />
      <Table x={220} name="orders" />
      <Table x={420} name="products" />
      {[140, 220, 340, 420].map((cx) => (
        <circle key={cx} cx={cx} cy={86} r={4} fill={ACC} />
      ))}
      <path d="M280 116V150" stroke={ACC} strokeWidth={1.5}
        strokeDasharray="5 5" fill="none" />
      <rect x={150} y={150} width={260} height={44} rx={22}
        fill={PANEL} stroke={SOFT} strokeWidth={1.5} />
      <circle cx={180} cy={172} r={9} fill={WARM} />
      <text x={290} y={177} textAnchor="middle" fontSize="13"
        fontWeight="600" fill={INK}>Auth + role check</text>
    </Frame>
  );
}

function ProblemDiagram() {
  return (
    <Frame label="Application performance bottleneck before and after optimization">
      <path d="M30 180H530" stroke={SOFT} strokeWidth={1.5} opacity={0.5} />
      <path d="M30 150L110 146L170 70L210 24L250 70L310 148L420 144L530 146"
        stroke={SOFT} strokeWidth={1.5} strokeDasharray="5 5" fill="none" />
      <path d="M30 150L110 146L170 140L210 138L250 140L310 148L420 144L530 146"
        stroke={ACC} strokeWidth={3} fill="none" />
      <circle cx={210} cy={24} r={7} fill={WARM} />
      <circle cx={210} cy={138} r={7} fill={ACC} />
      <text x={226} y={28} fontSize="13" fontWeight="600" fill={INK}>
        Bottleneck found
      </text>
      <text x={226} y={124} fontSize="13" fontWeight="600" fill={INK}>
        After the fix
      </text>
    </Frame>
  );
}

const DIAGRAMS: Record<string, ComponentType> = {
  architecture: ArchitectureDiagram,
  practices: PracticesDiagram,
  backend: BackendDiagram,
  'problem-solving': ProblemDiagram,
};

const services: ServiceItem[] = [
  {
    id: 'architecture',
    title: 'SaaS & Business Platforms',
    tagline: 'Build products that grow with your business',
    description:
      'I develop structured SaaS platforms and business applications with multi-tenant architecture, role-based access, subscription workflows and centralized dashboards. Every part is designed around real business requirements and future growth.',
    icon: Layers,
    features: [
      'Multi-tenant architecture',
      'Business dashboards',
      'Role-based access control',
      'Subscription workflows',
      'Scalable application structure',
    ],
    techStack: ['Laravel', 'Next.js', 'PHP', 'PostgreSQL', 'TypeScript'],
  },
  {
    id: 'practices',
    title: 'Web Applications & Interfaces',
    tagline: 'Thoughtful interfaces, maintainable code',
    description:
      'I build responsive web applications with reusable components, clear application structure and intuitive user experiences. From interactive dashboards to complete business portals, the focus stays on usability, consistency and maintainability.',
    icon: Code2,
    features: [
      'Responsive UI development',
      'Reusable components',
      'Interactive dashboards',
      'Frontend architecture',
      'Performance-conscious development',
    ],
    techStack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    id: 'backend',
    title: 'Backend, APIs & Database Development',
    tagline: 'Reliable logic behind every application',
    description:
      'I design backend systems that keep business operations organized and secure. This includes REST API development, relational database design, authentication, authorization and structured data management.',
    icon: Database,
    features: [
      'REST API development',
      'Database schema design',
      'Authentication & authorization',
      'Business logic implementation',
      'Query optimization',
    ],
    techStack: ['Laravel', 'PHP', 'PostgreSQL', 'MySQL', 'REST APIs'],
  },
  {
    id: 'problem-solving',
    title: 'Automation & Problem Solving',
    tagline: 'Less manual work, better workflows',
    description:
      'I help streamline repetitive business processes through workflow automation and system integrations. I also investigate application bugs, performance bottlenecks and complex business logic to deliver practical, maintainable solutions.',
    icon: Bug,
    features: [
      'Business workflow automation',
      'System integrations',
      'Debugging & troubleshooting',
      'Performance optimization',
      'Operational process improvements',
    ],
    techStack: ['Laravel', 'Python', 'REST APIs', 'PostgreSQL', 'Git'],
  },
];

export default function Services() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduceMotion = useReducedMotion();

  const current = Math.min(active, services.length - 1);
  const service = services[current];
  const Icon = service.icon;
  const Diagram = DIAGRAMS[service.id];

  const select = (index: number, focus = false) => {
    setActive(index);
    if (focus) tabRefs.current[index]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = services.length - 1;
    let next: number | null = null;

    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      next = index === last ? 0 : index + 1;
    }
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      next = index === 0 ? last : index - 1;
    }
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = last;

    if (next !== null) {
      e.preventDefault();
      select(next, true);
    }
  };

  return (
    <section
      id="engineering"
      data-theme="light"
      className="py-12 sm:py-14 px-6 sm:px-10 lg:px-16 bg-[var(--sec-bg)] text-[var(--color-text-primary)] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto space-y-10">

        <div className="flex flex-col items-center text-center space-y-4">
<motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-2xl sm:text-3xl md:text-4xl font-bold font-space-grotesk tracking-tight max-w-3xl"
          >
            Engineering <span className="text-[#B4532A]">Your Ideas Into Reliable Software</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-[var(--color-text-secondary)] max-w-2xl text-sm md:text-base font-inter"
          >
            From SaaS platforms and business applications to backend systems and automation, I turn business requirements into practical software solutions.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid min-w-0 gap-6 lg:gap-0 lg:grid-cols-[5fr_7fr] items-start"
        >
          <div
            role="tablist"
            aria-label="Services"
            className="engineering-tabs flex max-w-full min-w-0 lg:flex-col overflow-x-auto lg:overflow-visible border-b lg:border-b-0 lg:border-l border-[var(--color-border)]"
          >
            {services.map((s, i) => {
              const TabIcon = s.icon;
              const isActive = i === current;

              return (
                <button
                  key={s.id}
                  ref={(el) => { tabRefs.current[i] = el; }}
                  role="tab"
                  id={`service-tab-${s.id}`}
                  aria-selected={isActive}
                  aria-controls={`service-panel-${s.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => select(i)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className={[
                    'flex shrink-0 items-start gap-3 text-left whitespace-nowrap lg:whitespace-normal',
                    'px-4 py-3.5 -mb-px lg:mb-0 lg:-ml-px border-b-2 lg:border-b-0 lg:border-l-2',
                    'transition-colors duration-200 font-inter',
                    'focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#B4532A] focus-visible:outline-offset-2',
                    isActive
                      ? 'border-[#B4532A] bg-[var(--color-surface-elevated)] text-[var(--color-text-primary)]'
                      : 'border-transparent text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]',
                  ].join(' ')}
                >
                  <TabIcon
                    className={`w-5 h-5 mt-0.5 shrink-0 ${isActive ? 'text-[#B4532A]' : ''}`}
                    aria-hidden={true}
                  />
                  <span>
                    <span className="block font-semibold">{s.title}</span>
                    <span className="hidden lg:block text-sm opacity-80">{s.tagline}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="min-w-0 rounded-2xl lg:rounded-l-none bg-[var(--color-surface)] border border-[var(--color-border)] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={service.id}
                role="tabpanel"
                id={`service-panel-${service.id}`}
                aria-labelledby={`service-tab-${service.id}`}
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <div className="bg-[var(--color-surface-elevated)] border-b border-[var(--color-border)] p-3 sm:p-3">
                  {Diagram ? (
                    <Diagram />
                  ) : (
                    <div className="flex items-center justify-center h-24 text-[#B4532A]">
                      <Icon className="w-12 h-12" aria-hidden={true} />
                    </div>
                  )}
                </div>

                <div className="p-3 sm:p-4">
                  <span className="block text-xs font-mono text-[var(--color-text-muted)] mb-2">
                    {service.tagline}
                  </span>

                  <h3 className="text-xl sm:text-2xl font-bold font-space-grotesk mb-3">
                    {service.title}
                  </h3>

                  <p className="text-sm text-[var(--color-text-secondary)] font-inter leading-relaxed max-w-xl mb-5">
                    {service.description}
                  </p>

                  {service.features.length > 0 && (
                    <ul className="flex flex-wrap gap-2 mb-6">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="px-3 py-1 rounded-full border border-[var(--color-border)] text-xs sm:text-sm font-inter text-[var(--color-text-primary)]"
                        >
                          {feature}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="pt-4 border-t border-[var(--color-border)] flex flex-wrap gap-2 items-center justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {service.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 text-[11px] font-mono rounded-md bg-[var(--tag-bg)] border border-[var(--tag-border)] text-[var(--tag-text)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <a
                      href="#contact"
                      className="p-1.5 rounded-lg text-[var(--color-text-muted)] hover:text-[#B4532A]"
                      aria-label={`Inquire about ${service.title}`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="p-8 sm:p-10 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left relative overflow-hidden"
        >
          <div className="space-y-2 z-10">
            <h4 className="text-xl font-bold font-space-grotesk">
              Have a project in mind?
            </h4>
            <p className="text-sm text-[var(--color-text-secondary)] font-inter max-w-xl">
              Let&apos;s discuss your requirements and explore how I can help build the right solution for your business.
            </p>
          </div>

          <a
            href="#contact"
            className="z-10 shrink-0 px-6 py-3 rounded-xl bg-[#B4532A] text-[var(--btn-primary-text)] font-semibold font-space-grotesk text-sm"
          >
            Start a Conversation
          </a>
        </motion.div>

      </div>
    </section>
  );
}

