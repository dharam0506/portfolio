import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import type { ProjectEntry } from "@/types/portfolio";
import { EditorialBadge } from "@/components/ui/EditorialBadge";

interface ProjectCardProps {
  project: ProjectEntry;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="editorial-card-lift flex flex-col justify-between rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <Link
            href={`/projects/${project.slug}`}
            className="font-serif text-xl font-medium tracking-tight text-[var(--ink-primary)] underline-offset-4 hover:underline"
          >
            {project.title}
          </Link>
          <span className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
            {project.date}
          </span>
        </div>

        <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
          {project.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.metrics.map((metric) => (
            <EditorialBadge key={metric} variant="solid">
              {metric}
            </EditorialBadge>
          ))}
          {project.stack.map((tech) => (
            <EditorialBadge key={tech} variant="recessed">
              {tech}
            </EditorialBadge>
          ))}
        </div>

        <ul className="mt-4 space-y-1.5 border-t border-[var(--border-hairline)] pt-4 text-xs leading-relaxed text-[var(--ink-secondary)]">
          {project.highlights.slice(0, 3).map((point) => (
            <li key={point} className="flex gap-2">
              <span
                aria-hidden="true"
                className="font-mono text-[var(--ink-muted)]"
              >
                —
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4 font-mono text-xs">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1 font-medium text-[var(--ink-primary)] underline-offset-4 hover:underline"
        >
          Read Case Study
          <ArrowUpRight className="editorial-arrow h-3.5 w-3.5" aria-hidden="true" />
        </Link>

        <div className="flex items-center gap-4 text-[var(--ink-muted)]">
          {project.paperUrl ? (
            <a
              href={project.paperUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[var(--ink-primary)] hover:underline underline-offset-4"
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              JETIR Paper
            </a>
          ) : null}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[var(--ink-primary)] hover:underline underline-offset-4"
          >
            Source
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
