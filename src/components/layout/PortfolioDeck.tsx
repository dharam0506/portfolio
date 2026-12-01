"use client";

import { useCallback, useEffect, useState } from "react";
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
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";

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
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [transitionCount, setTransitionCount] = useState(0);
  const [viewMode, setViewMode] = useState<"slide" | "scroll">("scroll");

  const goToSlide = useCallback(
    (idx: number, forcedDir?: "next" | "prev") => {
      const normalized = ((idx % SLIDES.length) + SLIDES.length) % SLIDES.length;
      if (forcedDir) {
        setDirection(forcedDir);
      } else {
        setDirection(normalized >= slideIndex ? "next" : "prev");
      }
      setSlideIndex(normalized);
      setTransitionCount((c) => c + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [slideIndex]
  );

  useEffect(() => {
    if (viewMode !== "slide") return;
    function onKeyDown(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "ArrowRight") {
        goToSlide(slideIndex + 1, "next");
      } else if (e.key === "ArrowLeft") {
        goToSlide(slideIndex - 1, "prev");
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goToSlide, slideIndex, viewMode]);

  const progressPct = ((slideIndex + 1) / SLIDES.length) * 100;
  const slideAnimClass =
    direction === "next" ? "animate-slide-next" : "animate-slide-prev";

  return (
    <div
      id="top"
      className="flex min-h-screen flex-col justify-between bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
    >
      {/* Top 2px Progress Bar */}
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
      ) : (
        <ScrollProgressBar />
      )}

      {/* Forest Curtain Wipe Overlay (triggers on slide changes) */}
      {viewMode === "slide" && transitionCount > 0 ? (
        <div
          key={`curtain-${transitionCount}`}
          aria-hidden="true"
          className={`pointer-events-none fixed inset-0 z-50 bg-[var(--ink-primary)] print:hidden ${
            direction === "next"
              ? "animate-curtain-next"
              : "animate-curtain-prev"
          }`}
        />
      ) : null}

      {/* Main Content (Zero Top Header Bar) */}
      <main className="mx-auto w-full max-w-5xl flex-1 px-5 pb-24 pt-8 sm:px-8 lg:pt-12">
        {viewMode === "slide" ? (
          <div
            key={`${SLIDES[slideIndex]?.id}-${transitionCount}`}
            className={transitionCount > 0 ? slideAnimClass : ""}
          >
            {slideIndex === 0 ? (
              <HeroSection
                profile={content.profile}
                projectsCount={content.projects.length}
                certificationsCount={content.certifications.length}
                experienceCount={content.experienceEntries.length}
                onJumpToProjects={() => goToSlide(1, "next")}
                onJumpToExperience={() => goToSlide(2, "next")}
                onJumpToResearch={() => goToSlide(4, "next")}
                onJumpToContact={() => goToSlide(6, "next")}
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
          </div>
        ) : (
          <div className="space-y-24">
            <HeroSection
              profile={content.profile}
              projectsCount={content.projects.length}
              certificationsCount={content.certifications.length}
              experienceCount={content.experienceEntries.length}
            />
            <ScrollReveal>
              <ProjectsSection projects={content.projects} />
            </ScrollReveal>
            <ScrollReveal>
              <ExperienceSection
                experienceEntries={content.experienceEntries}
              />
            </ScrollReveal>
            <ScrollReveal>
              <SkillsSection skillCategories={content.skillCategories} />
            </ScrollReveal>
            <ScrollReveal>
              <div>
                <ResearchSection
                  researchPublication={content.researchPublication}
                />
                <CertificationsSection
                  certifications={content.certifications}
                />
              </div>
            </ScrollReveal>
            <ScrollReveal>
              <EducationSection educationEntries={content.educationEntries} />
            </ScrollReveal>
            <ScrollReveal>
              <ContactSection profile={content.profile} />
            </ScrollReveal>
          </div>
        )}
      </main>

      {/* Minimalist Bottom Floating Dock */}
      <div className="pointer-events-none fixed inset-x-0 bottom-5 z-40 flex justify-center px-4 print:hidden">
        <nav
          aria-label="Portfolio navigation dock"
          className="pointer-events-auto inline-flex items-center gap-3 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)]/95 px-4 py-2 font-mono text-xs shadow-sm"
        >
          {viewMode === "slide" ? (
            <>
              <button
                type="button"
                onClick={() => goToSlide(slideIndex - 1, "prev")}
                aria-label="Previous slide"
                className="dock-btn rounded px-1.5 py-0.5 text-[var(--ink-primary)] hover:bg-[var(--bg-recessed)]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <div className="flex items-center gap-1.5">
                {SLIDES.map((s, idx) => {
                  const active = idx === slideIndex;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => goToSlide(idx)}
                      title={`${s.index} ${s.label}`}
                      aria-label={`Go to slide ${s.index}: ${s.label}`}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        active
                          ? "w-6 bg-[var(--ink-primary)]"
                          : "w-1.5 bg-[var(--ink-primary)]/25 hover:scale-125 hover:bg-[var(--ink-primary)]/55"
                      }`}
                    />
                  );
                })}
              </div>

              <span className="text-[11px] text-[var(--ink-muted)] tabular-nums">
                {SLIDES[slideIndex]?.index}/07
              </span>

              <button
                type="button"
                onClick={() => goToSlide(slideIndex + 1, "next")}
                aria-label="Next slide"
                className="dock-btn rounded px-1.5 py-0.5 text-[var(--ink-primary)] hover:bg-[var(--bg-recessed)]"
              >
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <span
                aria-hidden="true"
                className="h-3.5 w-px bg-[var(--border-hairline)]"
              />
            </>
          ) : (
            <>
              <div className="hidden items-center gap-3.5 sm:flex">
                <a
                  href="#projects"
                  className="editorial-link-sweep text-[11px] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                >
                  Projects
                </a>
                <a
                  href="#experience"
                  className="editorial-link-sweep text-[11px] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                >
                  Experience
                </a>
                <a
                  href="#skills"
                  className="editorial-link-sweep text-[11px] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                >
                  Skills
                </a>
                <a
                  href="#research"
                  className="editorial-link-sweep text-[11px] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                >
                  Research
                </a>
                <a
                  href="#contact"
                  className="editorial-link-sweep text-[11px] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                >
                  Contact
                </a>
              </div>
              <span
                aria-hidden="true"
                className="hidden h-3.5 w-px bg-[var(--border-hairline)] sm:inline-block"
              />
            </>
          )}

          <button
            type="button"
            onClick={() => {
              setViewMode((m) => (m === "slide" ? "scroll" : "slide"));
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="dock-btn inline-flex items-center gap-1.5 text-[11px] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
          >
            {viewMode === "slide" ? (
              <>
                <Rows3 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Scroll</span>
              </>
            ) : (
              <>
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Slide Deck</span>
              </>
            )}
          </button>
        </nav>
      </div>

      <SiteFooter />
    </div>
  );
}
