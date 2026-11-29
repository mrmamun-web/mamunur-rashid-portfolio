
"use client";

export type ProjectFilter = "all" | "saas" | "web" | "ai";

const filters: { label: string; value: ProjectFilter }[] = [
  { label: "All", value: "all" },
  { label: "SaaS", value: "saas" },
  { label: "Web apps", value: "web" },
  { label: "AI", value: "ai" },
];

type ProjectFiltersProps = {
  activeFilter: ProjectFilter;
  onChange: (filter: ProjectFilter) => void;
};

export default function ProjectFilters({
  activeFilter,
  onChange,
}: ProjectFiltersProps) {
  return (
    <div
      className="projects-filters flex flex-wrap items-center gap-2"
      role="group"
      aria-label="Filter projects"
    >
      {filters.map((filter) => {
        const isActive = activeFilter === filter.value;

        return (
          <button
            key={filter.value}
            type="button"
            className={`projects-filter rounded-full border px-4 py-1.5 text-xs font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B4532A] ${
              isActive
                ? "is-active border-[#B4532A] bg-[#F1EAD5] text-[#B4532A]"
                : "border-[#B4532A]/30 bg-transparent text-[#B4532A] hover:border-[#B4532A] hover:bg-[#F1EAD5]"
            }`}
            aria-pressed={isActive}
            onClick={() => onChange(filter.value)}
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}

