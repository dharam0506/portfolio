import { ArrowUpRight } from "lucide-react";
import { experienceEntries as defaultExperience } from "@/data";
import type { ExperienceEntry } from "@/types/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EditorialBadge } from "@/components/ui/EditorialBadge";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface ExperienceSectionProps {
  experienceEntries?: ExperienceEntry[];
}

export function ExperienceSection({
  experienceEntries = defaultExperience,
}: ExperienceSectionProps) {
  return (
    <section id="experience" className="scroll-mt-24">
      <SectionHeading
        index="03"
        title="Experience"
        subtitle="Production client-server web engineering and data-backed digital content growth."
      />

      <div className="space-y-5">
        {experienceEntries.map((entry, idx) => (
          <ScrollReveal key={entry.id} delayMs={idx * 80}>
            <article className="editorial-card-lift rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
              <div>
                <h3 className="font-serif text-xl font-medium text-[var(--ink-primary)]">
                  {entry.role}
                </h3>
                <p className="text-sm font-medium text-[var(--ink-secondary)]">
                  {entry.company}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <EditorialBadge variant="recessed">{entry.mode}</EditorialBadge>
                <span className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                  {entry.dates}
                </span>
              </div>
            </div>

            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {entry.highlights.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span
                    aria-hidden="true"
                    className="font-mono text-xs text-[var(--ink-muted)]"
                  >
                    —
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 border-t border-[var(--border-hairline)] pt-3">
              <a
                href={entry.proofUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs text-[var(--ink-primary)] underline-offset-4 hover:underline"
              >
                {entry.proofLabel}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
