import type { LucideIcon } from "lucide-react";
import { Leaf, Store } from "lucide-react";

export type ProjectArticle = {
  title: string;
  subtitle: string;
  overview: string;
  challenge: string;
  solution: string;
  technologies: string[];
  features: string[];
  architecture: { title: string; description: string }[];
  learnings: string[];
  status: string;
  github?: string;
  demo?: string;
};

export const PROJECT_ARTICLES: Record<string, ProjectArticle> = {
  "nature-agro": {
    title: "Nature Agro",
    subtitle: "Agricultural Business Management & E-commerce Platform",
    overview:
      "Nature Agro is an agricultural business management platform designed to manage agro products, poultry farm operations, inventory, purchases, and sales through a centralized administration system.",
    challenge:
      "Managing agricultural business operations requires accurate inventory tracking, purchase records, sales management, farm production records, and financial visibility. Keeping these activities organized across separate processes makes business management difficult.",
    solution:
      "I developed a centralized management platform with Laravel and Filament, bringing inventory, farm operations, purchasing, and sales workflows together in one administrative environment.",
    technologies: ["Laravel 13", "Filament 5", "PHP", "PostgreSQL", "Tailwind CSS"],
    features: [
      "Centralized administrative dashboard",
      "Inventory and stock management",
      "Feed and medicine purchase tracking",
      "Poultry farm production management",
      "Egg production and chick batch tracking",
      "Sales and transaction management",
      "Farm expense and profit/loss reporting",
    ],
    architecture: [
      {
        title: "Application Layer",
        description: "Laravel provides the backend application structure, business logic, validation, and workflow management.",
      },
      {
        title: "Administration Layer",
        description: "Filament provides structured administrative resources, forms, tables, and management interfaces.",
      },
      {
        title: "Database Layer",
        description: "PostgreSQL stores business records, inventory movements, farm operations, and financial transactions.",
      },
    ],
    learnings: [
      "Designing business-oriented database structures",
      "Building inventory and financial workflows",
      "Implementing FIFO-based inventory costing",
      "Managing interconnected farm operations",
    ],
    status: "In Progress",
    github: "https://github.com/mrmamun-web/nature-agro",
    demo: "https://natureagro.onrender.com/admin",
  },

  "auto-marketplace-modernization": {
    title: "Auto Marketplace Modernization",
    subtitle: "Vehicle Marketplace & Software Architecture",
    overview:
      "A vehicle marketplace modernization project focused on cleaner application architecture, improved maintainability, and more organized vehicle listing management.",
    challenge:
      "Legacy marketplace applications can become difficult to maintain as business logic, vehicle listing workflows, and application responsibilities grow. A more structured architecture helps improve long-term maintainability.",
    solution:
      "The project focuses on modernizing the application structure, organizing system responsibilities, and improving the overall vehicle listing management workflow.",
    technologies: [
      "Laravel",
      "PHP",
      "PostgreSQL",
      "JavaScript",
      "Marketplace Architecture",
    ],
    features: [
      "Vehicle marketplace architecture",
      "Organized vehicle listing workflows",
      "Improved application maintainability",
      "Structured application responsibilities",
      "Modernization-oriented architecture",
    ],
    architecture: [
      {
        title: "Application Layer",
        description: "Organized application responsibilities and business logic.",
      },
      {
        title: "Marketplace Layer",
        description: "Structured vehicle listing and marketplace workflows.",
      },
      {
        title: "Data Layer",
        description: "A maintainable approach to application data management.",
      },
    ],
    learnings: [
      "Modernizing existing application structures",
      "Improving maintainability",
      "Organizing marketplace business logic",
      "Designing scalable application workflows",
    ],
    status: "Completed",
    github: "",
    demo: "",
  },
};
