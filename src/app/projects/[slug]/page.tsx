import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, BookOpen } from "lucide-react";
import { projects } from "@/data";
import { getPortfolioContent } from "@/lib/content/store";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { EditorialBadge } from "@/components/ui/EditorialBadge";

export const revalidate = 60;

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const { content } = await getPortfolioContent();
  const project = content.projects.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Project Not Found — Dharam Patel" };
  }
  return {
    title: `${project.title} — Dharam Patel`,
    description: project.summary,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: ProjectPageProps) {
  const { slug } = await params;
  const { content } = await getPortfolioContent();
  const project = content.projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <SiteHeader />

      <main className="mx-auto max-w-4xl px-5 py-12 sm:px-8">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-muted)] underline-offset-4 hover:text-[var(--ink-primary)] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Selected Projects
        </Link>

        <header className="mt-6 border-b border-[var(--border-hairline)] pb-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)]">
              Case Study · {project.date}
            </span>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[var(--ink-primary)] underline-offset-4 hover:underline"
            >
              GitHub Repository
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <h1 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[var(--ink-primary)] sm:text-4xl">
            {project.title}
          </h1>

          <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
            {project.summary}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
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
        </header>

        <section className="mt-8 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
          <h2 className="font-serif text-xl font-medium text-[var(--ink-primary)]">
            Architecture & Key Engineering Highlights
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
            {project.highlights.map((item) => (
              <li key={item} className="flex gap-3">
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
        </section>

        {project.paperUrl ? (
          <section className="mt-6 rounded-lg border border-[var(--border-strong)] bg-[var(--ink-primary)] p-6 text-[var(--ink-on-accent)]">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--bg-canvas)]">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              Related Research Publication
            </div>
            <p className="mt-2 font-serif text-lg">
              <em>
                TradeLogX: AI-Enhanced Automated Trading Journal and Analytics
                Platform for the Indian Equity Market
              </em>
            </p>
            <a
              href={project.paperUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1 rounded bg-[var(--bg-canvas)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--ink-primary)] transition-opacity hover:opacity-90"
            >
              Read Published Paper (JETIR2601208)
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </section>
        ) : null}
      </main>

      <SiteFooter />
    </div>
  );
}
