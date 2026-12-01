import { educationEntries as defaultEducation } from "@/data";
import type { EducationEntry } from "@/types/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface EducationSectionProps {
  educationEntries?: EducationEntry[];
}

export function EducationSection({
  educationEntries = defaultEducation,
}: EducationSectionProps) {
  return (
    <section id="education" className="scroll-mt-24">
      <SectionHeading
        index="06"
        title="Education"
        subtitle="Academic progression in Information Technology across Mumbai."
      />

      <ScrollReveal>
        <div className="divide-y divide-[var(--border-hairline)] rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          {educationEntries.map((edu) => (
            <article
              key={edu.id}
              className="flex flex-col justify-between gap-2 p-5 sm:flex-row sm:items-baseline"
            >
              <div>
                <h3 className="font-serif text-lg font-medium text-[var(--ink-primary)]">
                  {edu.degree}
                </h3>
                <p className="mt-0.5 text-sm text-[var(--ink-secondary)]">
                  {edu.institution}
                </p>
              </div>
              <div className="shrink-0 text-left font-mono text-xs text-[var(--ink-muted)] sm:text-right tabular-nums">
                <p>{edu.dates}</p>
                <p className="mt-0.5">{edu.location}</p>
              </div>
            </article>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
