export type SkillLayerId =
  | "engineering"
  | "frontend"
  | "backend"
  | "database"
  | "tools";

export type SkillIcon = {
  slug: string;
  variant?: "original" | "plain" | "line" | "original-wordmark";
};

export type Skill = {
  name: string;
  icon?: SkillIcon;
  invert?: boolean;
};

export type SkillLayer = {
  id: SkillLayerId;
  title: string;
  role: string;
  color: string;
  skills: Skill[];
};

export const devicon = (
  slug: string,
  variant: string = "original"
): string =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${slug}/${slug}-${variant}.svg`;

export const SKILL_LAYERS: SkillLayer[] = [
  {
    id: "engineering",
    title: "Engineering Principles",
    role: "System thinking & architecture",
    color: "#B4532A",
    skills: [
      { name: "SaaS Architecture" },
      { name: "Multi-Tenant Architecture" },
      { name: "System Design" },
      { name: "Business Process Automation" },
      { name: "CRM Development" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Engineering",
    role: "User interface & experience",
    color: "#38BDF8",
    skills: [
      {
        name: "Next.js",
        icon: { slug: "nextjs", variant: "original" },
        invert: true,
      },
      {
        name: "React.js",
        icon: { slug: "react", variant: "original" },
      },
      {
        name: "TypeScript",
        icon: { slug: "typescript", variant: "original" },
      },
      {
        name: "JavaScript",
        icon: { slug: "javascript", variant: "original" },
      },
      {
        name: "Tailwind CSS",
        icon: { slug: "tailwindcss", variant: "original" },
      },
    ],
  },
  {
    id: "backend",
    title: "Backend Engineering",
    role: "Application logic & APIs",
    color: "#4ADE80",
    skills: [
      {
        name: "Laravel",
        icon: { slug: "laravel", variant: "original" },
      },
      {
        name: "PHP",
        icon: { slug: "php", variant: "plain" },
      },
      {
        name: "Python",
        icon: { slug: "python", variant: "original" },
      },
      { name: "FastAPI" },
      { name: "REST APIs" },
      { name: "Authentication & Authorization" },
      { name: "Object-Oriented Programming" },
    ],
  },
  {
    id: "database",
    title: "Database Engineering",
    role: "Data modeling & optimization",
    color: "#C084FC",
    skills: [
      {
        name: "PostgreSQL",
        icon: { slug: "postgresql", variant: "original" },
      },
      {
        name: "MySQL",
        icon: { slug: "mysql", variant: "original" },
      },
      { name: "Database Design" },
      { name: "Query Optimization" },
    ],
  },
  {
    id: "tools",
    title: "Development & DevOps Tools",
    role: "Workflow & infrastructure",
    color: "#FBBF24",
    skills: [
      {
        name: "Git & GitHub",
        icon: { slug: "git", variant: "original" },
      },
      {
        name: "Docker",
        icon: { slug: "docker", variant: "original" },
      },
      {
        name: "Linux",
        icon: { slug: "linux", variant: "original" },
      },
    ],
  },
];

export const layer = (id: SkillLayerId): SkillLayer =>
  SKILL_LAYERS.find((item) => item.id === id)!;
