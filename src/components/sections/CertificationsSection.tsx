import { ArrowUpRight } from "lucide-react";
import { certifications as defaultCertifications } from "@/data";
import type { CertificationEntry } from "@/types/portfolio";
import { EditorialBadge } from "@/components/ui/EditorialBadge";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface CertificationsSectionProps {
  certifications?: CertificationEntry[];
}

export function CertificationsSection({
  certifications = defaultCertifications,
}: CertificationsSectionProps) {
  return (
    <div id="certifications" className="mt-8 scroll-mt-24">
      <div className="mb-4 flex items-baseline justify-between gap-2">
        <h3 className="font-serif text-xl font-medium text-[var(--ink-primary)]">
          Certifications
        </h3>
        <span className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
          {certifications.length} Verified Credentials
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {certifications.map((cert, idx) => (
          <ScrollReveal key={cert.id} delayMs={idx * 50}>
            <article className="editorial-card-lift flex h-full flex-col justify-between rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
            <div>
              <h4 className="font-serif text-lg font-medium text-[var(--ink-primary)]">
                {cert.title}
              </h4>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {cert.topics.map((topic) => (
                  <EditorialBadge key={topic} variant="recessed">
                    {topic}
                  </EditorialBadge>
                ))}
              </div>
            </div>

            <div className="mt-4 border-t border-[var(--border-hairline)] pt-3">
              <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs text-[var(--ink-primary)] underline-offset-4 hover:underline"
              >
                Verify Credential
                <ArrowUpRight className="editorial-arrow h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}
