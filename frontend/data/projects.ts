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
  
];
