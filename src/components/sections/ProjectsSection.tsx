"use client";

import { useState } from "react";
import { projects as defaultProjects } from "@/data";
import type { ProjectCategory, ProjectEntry } from "@/types/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

type FilterValue = "all" | ProjectCategory;

const filters: { label: string; value: FilterValue }[] = [
  { label: "All", value: "all" },
  { label: "AI & Agents", value: "ai-agents" },
  { label: "Full-Stack", value: "full-stack" },
  { label: "Deep Learning", value: "deep-learning" },
];

interface ProjectsSectionProps {
  projects?: ProjectEntry[];
}

export function ProjectsSection({
  projects = defaultProjects,
}: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");

  const visibleProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="scroll-mt-24">
      <SectionHeading
        index="02"
        title="Selected Projects"
        subtitle="Multi-agent systems, quantitative analytics, sequence modeling, and full-stack platforms."
      />

      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="mb-6 flex flex-wrap gap-2"
      >
        {filters.map((filter) => {
          const isActive = activeFilter === filter.value;
          return (
            <button
              key={filter.value}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(filter.value)}
              className={`rounded border px-3 py-1.5 font-mono text-xs transition-colors ${
                isActive
                  ? "border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--ink-on-accent)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {visibleProjects.map((project, idx) => (
          <ScrollReveal key={project.slug} delayMs={idx * 85}>
            <ProjectCard project={project} />
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
