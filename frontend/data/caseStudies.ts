export type CaseStudy = {
  slug: string;
  eyebrow: string;
  overview: string;
  challenge: string;
  solution: string;
  technologies: string[];
  highlights: string[];
};

export const CASE_STUDIES: Record<string, CaseStudy> = {
  motohave: {
    slug: "motohave",
    eyebrow: "Automotive Dealer SaaS",
    overview: "A multi-tenant automotive dealer SaaS platform designed to help dealerships manage operations through isolated workspaces and role-based access.",
    challenge: "Building a scalable platform where multiple dealerships can operate independently without exposing one another's business data.",
    solution: "Designed a multi-tenant architecture with isolated dealership workspaces, role-based permissions, and a scalable REST API.",
    technologies: ["Laravel", "PostgreSQL", "Multi-tenancy", "REST API"],
    highlights: ["Isolated dealership workspaces", "Role-based access control", "Scalable multi-tenant architecture"],
  },
  "nature-agro": {
    slug: "nature-agro",
    eyebrow: "Farm Management System",
    overview: "A private poultry farm management system for managing flock operations, egg production, incubation, inventory, expenses, and sales.",
    challenge: "Managing interconnected farm operations, production records, inventory costing, and financial transactions in one reliable system.",
    solution: "Developed a centralized Laravel application with Filament administration, PostgreSQL storage, and integrated farm management workflows.",
    technologies: ["Laravel 13", "Filament 5", "PostgreSQL", "PHP"],
    highlights: ["Parent flock and chick batch management", "Egg production and incubation tracking", "Feed and medicine inventory", "Sales and profitability reports"],
  },
  antony: {
    slug: "antony",
    eyebrow: "Local AI Assistant",
    overview: "A local AI assistant designed to run directly on a personal computer without depending on cloud-based processing.",
    challenge: "Creating an accessible AI assistant experience while keeping processing and execution local to the user's machine.",
    solution: "Designed a Python-based application with a FastAPI service layer for local AI functionality.",
    technologies: ["Python", "FastAPI", "Local AI"],
    highlights: ["Local-first AI concept", "Python-based architecture", "FastAPI service integration"],
  },
  "auto-marketplace-modernization": {
    slug: "auto-marketplace-modernization",
    eyebrow: "Automotive Marketplace Engineering",
    overview: "A vehicle marketplace modernization project focused on improving application architecture, maintainability, and vehicle listing management.",
    challenge: "Improving the structure of an automotive marketplace while making its core workflows easier to maintain and extend.",
    solution: "Focused on architectural improvements, cleaner application structure, and more maintainable marketplace workflows.",
    technologies: ["Laravel", "Refactoring", "Marketplace"],
    highlights: ["Modernized application structure", "Improved maintainability", "Cleaner vehicle listing workflows"],
  },
  "personal-portfolio": {
    slug: "personal-portfolio",
    eyebrow: "Personal Developer Portfolio",
    overview: "A personal developer portfolio built to present professional experience, projects, technical skills, and the journey behind the work.",
    challenge: "Creating a portfolio experience that presents professional work clearly while remaining maintainable and fast.",
    solution: "Built a modern Next.js frontend with reusable components and a structured project presentation system.",
    technologies: ["Next.js", "TypeScript", "React"],
    highlights: ["Responsive portfolio experience", "Reusable frontend components", "Project and professional journey presentation"],
  },
};

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES[slug];
}
