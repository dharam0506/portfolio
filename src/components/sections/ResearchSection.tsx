import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { researchPublication as defaultResearch } from "@/data";
import type { ResearchPublication } from "@/types/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface ResearchSectionProps {
  researchPublication?: ResearchPublication;
}

export function ResearchSection({
  researchPublication = defaultResearch,
}: ResearchSectionProps) {
  return (
    <section id="research" className="scroll-mt-24">
      <SectionHeading
        index="05"
        title="Research & Credentials"
        subtitle="Peer-reviewed publication and verified technical certifications."
      />

      <ScrollReveal>
        <article className="editorial-card-lift rounded-lg border border-[var(--border-strong)] bg-[var(--ink-primary)] p-6 text-[var(--ink-on-accent)]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[var(--bg-canvas)]">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            Published Research Paper
          </span>
          <span className="rounded border border-[var(--ink-on-accent)]/25 px-2 py-0.5 font-mono text-[11px] text-[var(--bg-canvas)]">
            {researchPublication.confirmationId}
          </span>
        </div>

        <h3 className="mt-3 font-serif text-xl font-medium leading-snug text-[var(--ink-on-accent)] sm:text-2xl">
          <em>{researchPublication.title}</em>
        </h3>

        <p className="mt-2 font-mono text-xs text-[var(--bg-canvas)]/85">
          {researchPublication.venue}
        </p>

        {researchPublication.summary ? (
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--bg-canvas)]/90">
            {researchPublication.summary}
          </p>
        ) : null}

        <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-[var(--ink-on-accent)]/20 pt-4 font-mono text-xs">
          <a
            href={researchPublication.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded bg-[var(--bg-canvas)] px-3 py-1.5 font-medium text-[var(--ink-primary)] transition-opacity hover:opacity-90"
          >
            Read Published Paper
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <a
            href="/certificates/jetir-tradelogx-certificate.jpg"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded border border-[var(--ink-on-accent)]/35 px-3 py-1.5 font-medium text-[var(--bg-canvas)] transition-colors hover:bg-[var(--ink-on-accent)]/10"
          >
            Publication Certificate
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          {researchPublication.relatedProjectSlug ? (
            <Link
              href={`/projects/${researchPublication.relatedProjectSlug}`}
              className="inline-flex items-center gap-1 text-[var(--bg-canvas)] underline-offset-4 hover:underline"
            >
              View TradeLogX Case Study
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          ) : null}
        </div>
      </article>
      </ScrollReveal>
    </section>
  );
}
