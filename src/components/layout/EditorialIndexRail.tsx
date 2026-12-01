"use client";

import { useEffect, useState } from "react";

interface RailSection {
  id: string;
  index: string;
  label: string;
}

interface EditorialIndexRailProps {
  sections: RailSection[];
}

export function EditorialIndexRail({ sections }: EditorialIndexRailProps) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? "overview");

  useEffect(() => {
    const elements = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
          );
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [sections]);

  return (
    <nav aria-label="Section index" className="mt-3 space-y-1.5">
      {sections.map((section) => {
        const isActive = activeId === section.id;
        return (
          <a
            key={section.id}
            href={`#${section.id}`}
            className={`group flex items-baseline gap-2.5 border-l-2 py-1 pl-2.5 text-sm transition-colors ${
              isActive
                ? "border-[var(--ink-primary)] font-medium text-[var(--ink-primary)]"
                : "border-transparent text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
            }`}
          >
            <span className="font-mono text-[11px] tabular-nums text-[var(--ink-muted)] group-hover:text-[var(--ink-primary)]">
              {section.index}
            </span>
            <span>{section.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
