import {
  Bot,
  Car,
  Leaf,
  Store,
  UserRound,
  BookOpen,
  ExternalLink,
  Code2,
  Check,
} from "lucide-react";

import type { Project } from "@/data/projects";

type ProjectIconName = Project["icon"];

const projectIcons = {
  car: Car,
  leaf: Leaf,
  bot: Bot,
  store: Store,
  user: UserRound,
};

type ProjectIconProps = {
  name: ProjectIconName;
  className?: string;
};

export function ProjectIcon({
  name,
  className = "",
}: ProjectIconProps) {
  const Icon = projectIcons[name];

  return (
    <Icon
      className={className}
      size={26}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    />
  );
}

export function ProjectLinkIcon({
  type,
  className = "",
}: {
  type: "case-study" | "demo" | "source";
  className?: string;
}) {
  const icons = {
    "case-study": BookOpen,
    demo: ExternalLink,
    source: Code2,
  };

  const Icon = icons[type];

  return (
    <Icon
      className={className}
      size={15}
      strokeWidth={1.8}
      aria-hidden="true"
    />
  );
}

export function HighlightCheck() {
  return (
    <Check
      size={17}
      strokeWidth={1.8}
      aria-hidden="true"
    />
  );
}
