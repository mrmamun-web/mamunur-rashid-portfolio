export type Project = {
  slug: string;
  title: string;
  description: string;
  status?: "In progress" | "Completed";
  categories: ("saas" | "web" | "ai")[];
  tags: string[];
  icon: "car" | "leaf" | "bot" | "store" | "user";
  demoUrl?: string;
  sourceUrl?: string;
  articleUrl?: string;
  featured?: boolean;
  highlights?: string[];
};

export const PROJECTS: Project[] = [
  {
    slug: "motohave",
    title: "MotoHave",
    description:
      "A multi-tenant automotive dealer SaaS platform designed to help dealerships manage their operations through isolated workspaces, role-based access, and scalable architecture.",
    categories: ["saas", "web"],
    tags: ["Laravel", "PostgreSQL", "Multi-tenant", "REST API"],
    icon: "car",
    featured: true,

    // LIVE DEMO: Add the deployed project URL here.
    demoUrl: "https://auto-marketplace-modernization-mocha.vercel.app/",

    // SOURCE CODE: Add the GitHub repository URL here.
    sourceUrl: "https://github.com/mrmamun-web/auto-marketplace-modernization",

    // ARTICLE: Add the project case study/article URL here.
    articleUrl: "",

    highlights: [
      "Isolated workspace for each dealership",
      "Role-based access for owners, managers, and sales staff",
      "Designed to scale from one dealership to hundreds",
    ],
  },
  {
    slug: "nature-agro",
    title: "Nature Agro",
    description:
      "An e-commerce and administration platform for managing an agro products business, inventory, farm operations, and sales.",
    status: "In progress",
    categories: ["web", "saas"],
    tags: ["Laravel 13", "Filament", "PostgreSQL"],
    icon: "leaf",

    // LIVE DEMO: Add the deployed project URL here.
    demoUrl: "https://natureagro.onrender.com/admin",

    // SOURCE CODE: Add the GitHub repository URL here.
    sourceUrl: "https://github.com/mrmamun-web/nature-agro",

    // ARTICLE: Add the project case study/article URL here.
    articleUrl: "",
  },
  {
    slug: "antony",
    title: "Antony",
    description:
      "A local AI assistant that runs directly on a personal computer without requiring cloud-based processing.",
    categories: ["ai"],
    tags: ["Python", "FastAPI", "Local AI"],
    icon: "bot",

    // LIVE DEMO: Add the deployed project URL here.
    demoUrl: "",

    // SOURCE CODE: Add the GitHub repository URL here.
    sourceUrl: "",

    // ARTICLE: Add the project case study/article URL here.
    articleUrl: "",
  },
  {
    slug: "auto-marketplace-modernization",
    title: "Auto Marketplace",
    description:
      "A modernized vehicle marketplace with cleaner architecture, improved maintainability, and easier vehicle listing management.",
    categories: ["web", "saas"],
    tags: ["Laravel", "Refactoring", "Marketplace"],
    icon: "store",

    // LIVE DEMO: Add the deployed project URL here.
    demoUrl: "",

    // SOURCE CODE: Add the GitHub repository URL here.
    sourceUrl: "",

    // ARTICLE: Add the project case study/article URL here.
    articleUrl: "",
  },
  {
    slug: "personal-portfolio",
    title: "Personal Portfolio",
    description:
      "My developer portfolio featuring a Next.js frontend and FastAPI backend, built to present my work, experience, and technical journey.",
    categories: ["web"],
    tags: ["Next.js", "FastAPI", "TypeScript"],
    icon: "user",

    // LIVE DEMO: Add the deployed project URL here.
    demoUrl: "https://mamunur-rashid-portfolio.vercel.app/",

    // SOURCE CODE: Add the GitHub repository URL here.
    sourceUrl: "https://github.com/mrmamun-web/personal-portfolio",

    // ARTICLE: Add the project case study/article URL here.
    articleUrl: "",
  },
];
