"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Layers, Rows3 } from "lucide-react";
import type { PortfolioContent } from "@/lib/content/schema";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ResearchSection } from "@/components/sections/ResearchSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { SiteFooter } from "@/components/layout/SiteFooter";

const SLIDES = [
  { id: "overview", index: "01", label: "Overview" },
  { id: "projects", index: "02", label: "Projects" },
  { id: "experience", index: "03", label: "Experience" },
  { id: "skills", index: "04", label: "Technical Skills" },
  { id: "research", index: "05", label: "Research & Certs" },
  { id: "education", index: "06", label: "Education" },
  { id: "contact", index: "07", label: "Contact" },
] as const;

interface PortfolioDeckProps {
  content: PortfolioContent;
}

export function PortfolioDeck({ content }: PortfolioDeckProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [viewMode, setViewMode] = useState<"slide" | "scroll">("slide");

  const goToSlide = useCallback((idx: number) => {
    const normalized = ((idx % SLIDES.length) + SLIDES.length) % SLIDES.length;
    setSlideIndex(normalized);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (viewMode !== "slide") return;
    function onKeyDown(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "ArrowRight") {
        goToSlide(slideIndex + 1);
      } else if (e.key === "ArrowLeft") {
        goToSlide(slideIndex - 1);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goToSlide, slideIndex, viewMode]);

  const progressPct = ((slideIndex + 1) / SLIDES.length) * 100;

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)] flex flex-col justify-between">
      {/* Top Slide Progress Bar */}
      {viewMode === "slide" ? (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-[var(--bg-recessed)] print:hidden"
        >
          <div
            className="h-full bg-[var(--ink-primary)] transition-[width] duration-300 ease-out"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      ) : null}

      {/* Top Navigation & Slide Controls Bar */}
      <header className="sticky top-0 z-30 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/95 print:hidden">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => goToSlide(0)}
              className="font-serif text-lg font-medium tracking-tight text-[var(--ink-primary)]"
            >
              {content.profile.name}
              <span className="font-mono text-xs text-[var(--ink-muted)]">.</span>
            </button>

            {viewMode === "slide" ? (
              <span className="hidden rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-muted)] tabular-nums sm:inline-block">
                {SLIDES[slideIndex]?.index} / 07 · {SLIDES[slideIndex]?.label}
              </span>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {viewMode === "slide" ? (
              <>
                <button
                  type="button"
                  onClick={() => goToSlide(slideIndex - 1)}
                  className="inline-flex items-center gap-1 rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono text-xs text-[var(--ink-primary)] hover:bg-[var(--bg-recessed)]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() => goToSlide(slideIndex + 1)}
                  className="inline-flex items-center gap-1 rounded bg-[var(--ink-primary)] px-2.5 py-1.5 font-mono text-xs text-[var(--ink-on-accent)] hover:opacity-90"
                >
                  Next
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </>
            ) : null}

            <button
              type="button"
              onClick={() =>
                setViewMode((m) => (m === "slide" ? "scroll" : "slide"))
              }
              title="Switch between Slide Deck and Full Scroll view"
              className="inline-flex items-center gap-1.5 rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono text-xs text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
            >
              {viewMode === "slide" ? (
                <>
                  <Rows3 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Scroll View</span>
                </>
              ) : (
                <>
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Slide View</span>
                </>
              )}
            </button>

            <Link
              href="/resume"
              className="rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono text-xs text-[var(--ink-primary)] hover:bg-[var(--bg-recessed)]"
            >
              Resume
            </Link>
            <Link
              href="/login"
              className="rounded bg-[var(--ink-primary)] px-2.5 py-1.5 font-mono text-xs text-[var(--ink-on-accent)] hover:opacity-90"
            >
              Login
            </Link>
          </div>
        </div>

        {/* Mobile Quick Slide Tabs */}
        {viewMode === "slide" ? (
          <div className="mx-auto flex max-w-6xl gap-1.5 overflow-x-auto px-5 pb-2.5 lg:hidden">
            {SLIDES.map((s, idx) => {
              const active = idx === slideIndex;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  className={`shrink-0 rounded border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                    active
                      ? "border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--ink-on-accent)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)]"
                  }`}
                >
                  {s.index} {s.label}
                </button>
              );
            })}
          </div>
        ) : null}
      </header>

      {/* Main Content Area */}
      <div className="mx-auto w-full max-w-6xl flex-1 px-5 py-8 sm:px-8 lg:grid lg:grid-cols-[220px_1fr] lg:gap-12 lg:py-12">
        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--ink-muted)]">
                {viewMode === "slide" ? "Slides (← / →)" : "Index"}
              </p>
              <nav aria-label="Section index" className="mt-3 space-y-1.5">
                {SLIDES.map((section, idx) => {
                  const isActive = viewMode === "slide" && slideIndex === idx;
                  return viewMode === "slide" ? (
                    <button
                      key={section.id}
                      type="button"
                      onClick={() => goToSlide(idx)}
                      className={`group flex w-full items-baseline gap-2.5 border-l-2 py-1 pl-2.5 text-left text-sm transition-colors ${
                        isActive
                          ? "border-[var(--ink-primary)] font-medium text-[var(--ink-primary)]"
                          : "border-transparent text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                      }`}
                    >
                      <span className="font-mono text-[11px] tabular-nums text-[var(--ink-muted)] group-hover:text-[var(--ink-primary)]">
                        {section.index}
                      </span>
                      <span>{section.label}</span>
                    </button>
                  ) : (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="group flex items-baseline gap-2.5 border-l-2 border-transparent py-1 pl-2.5 text-sm text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                    >
                      <span className="font-mono text-[11px] tabular-nums text-[var(--ink-muted)] group-hover:text-[var(--ink-primary)]">
                        {section.index}
                      </span>
                      <span>{section.label}</span>
                    </a>
                  );
                })}
              </nav>
            </div>

            <div className="border-t border-[var(--border-hairline)] pt-4 font-mono text-[11px] leading-relaxed text-[var(--ink-muted)]">
              <p>{content.profile.location}</p>
              <p className="mt-1">M.Sc-IT · B.Sc-IT</p>
            </div>
          </div>
        </aside>

        <main className="min-w-0">
          {viewMode === "slide" ? (
            <div key={SLIDES[slideIndex]?.id} className="animate-slide-deck">
              {slideIndex === 0 ? (
                <HeroSection
                  profile={content.profile}
                  projectsCount={content.projects.length}
                  certificationsCount={content.certifications.length}
                  experienceCount={content.experienceEntries.length}
                  onJumpToProjects={() => goToSlide(1)}
                  onJumpToContact={() => goToSlide(6)}
                />
              ) : null}
              {slideIndex === 1 ? (
                <ProjectsSection projects={content.projects} />
              ) : null}
              {slideIndex === 2 ? (
                <ExperienceSection
                  experienceEntries={content.experienceEntries}
                />
              ) : null}
              {slideIndex === 3 ? (
                <SkillsSection skillCategories={content.skillCategories} />
              ) : null}
              {slideIndex === 4 ? (
                <div>
                  <ResearchSection
                    researchPublication={content.researchPublication}
                  />
                  <CertificationsSection
                    certifications={content.certifications}
                  />
                </div>
              ) : null}
              {slideIndex === 5 ? (
                <EducationSection educationEntries={content.educationEntries} />
              ) : null}
              {slideIndex === 6 ? (
                <ContactSection profile={content.profile} />
              ) : null}

              {/* Bottom Slide Footer Bar */}
              <div className="mt-10 flex items-center justify-between border-t border-[var(--border-hairline)] pt-5 font-mono text-xs">
                <button
                  type="button"
                  onClick={() => goToSlide(slideIndex - 1)}
                  className="inline-flex items-center gap-1.5 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Previous:{" "}
                  {SLIDES[(slideIndex - 1 + SLIDES.length) % SLIDES.length]?.label}
                </button>
                <button
                  type="button"
                  onClick={() => goToSlide(slideIndex + 1)}
                  className="inline-flex items-center gap-1.5 font-medium text-[var(--ink-primary)] hover:underline underline-offset-4"
                >
                  Next: {SLIDES[(slideIndex + 1) % SLIDES.length]?.label}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-20">
              <HeroSection
                profile={content.profile}
                projectsCount={content.projects.length}
                certificationsCount={content.certifications.length}
                experienceCount={content.experienceEntries.length}
              />
              <ProjectsSection projects={content.projects} />
              <ExperienceSection
                experienceEntries={content.experienceEntries}
              />
              <SkillsSection skillCategories={content.skillCategories} />
              <div>
                <ResearchSection
                  researchPublication={content.researchPublication}
                />
                <CertificationsSection
                  certifications={content.certifications}
                />
              </div>
              <EducationSection educationEntries={content.educationEntries} />
              <ContactSection profile={content.profile} />
            </div>
          )}
        </main>
      </div>

      <SiteFooter />
    </div>
  );
}
