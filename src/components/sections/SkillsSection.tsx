import { skillCategories as defaultSkills } from "@/data";
import type { SkillCategory } from "@/types/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EditorialBadge } from "@/components/ui/EditorialBadge";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface SkillsSectionProps {
  skillCategories?: SkillCategory[];
}

export function SkillsSection({
  skillCategories = defaultSkills,
}: SkillsSectionProps) {
  return (
    <section id="skills" className="scroll-mt-24">
      <SectionHeading
        index="04"
        title="Technical Skills"
        subtitle="Core languages, AI/LLM tooling, backend frameworks, infrastructure, and analytics."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {skillCategories.map((group, idx) => (
          <ScrollReveal key={group.id} delayMs={idx * 45}>
            <div className="editorial-card-lift h-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
            <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)]">
              {group.category}
            </h3>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <EditorialBadge key={item} variant="recessed">
                  {item}
                </EditorialBadge>
              ))}
            </div>
          </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
