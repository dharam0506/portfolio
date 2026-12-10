"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, FileText, Mail, Sparkles } from "lucide-react";
import {
  certifications as defaultCertifications,
  experienceEntries as defaultExperience,
  profile as defaultProfile,
  projects as defaultProjects,
} from "@/data";
import type { ProfileInfo } from "@/types/portfolio";
import { SubtleLinesCanvas } from "@/components/ui/SubtleLinesCanvas";

interface HeroSectionProps {
  profile?: ProfileInfo;
  projectsCount?: number;
  certificationsCount?: number;
  experienceCount?: number;
  onJumpToProjects?: () => void;
  onJumpToExperience?: () => void;
  onJumpToResearch?: () => void;
  onJumpToContact?: () => void;
}

const ROLE_PHRASES = [
  "Full-Stack & AI/LLM Engineer",
  "Multi-Agent Systems Builder",
  "Quantitative Analytics Developer",
];

export function HeroSection({
  profile = defaultProfile,
  projectsCount = defaultProjects.length,
  certificationsCount = defaultCertifications.length,
  experienceCount = defaultExperience.length,
  onJumpToProjects,
  onJumpToExperience,
  onJumpToResearch,
  onJumpToContact,
}: HeroSectionProps) {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charCount, setCharCount] = useState(ROLE_PHRASES[0]!.length);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const current = ROLE_PHRASES[phraseIdx] ?? ROLE_PHRASES[0]!;
    let delay = deleting ? 32 : 55;

    if (!deleting && charCount === current.length) {
      delay = 1800;
    } else if (deleting && charCount === 0) {
      delay = 250;
    }

    const timer = window.setTimeout(() => {
      if (!deleting && charCount < current.length) {
        setCharCount((c) => c + 1);
      } else if (!deleting && charCount === current.length) {
        setDeleting(true);
      } else if (deleting && charCount > 0) {
        setCharCount((c) => c - 1);
      } else {
        setDeleting(false);
        setPhraseIdx((i) => (i + 1) % ROLE_PHRASES.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charCount, deleting, phraseIdx]);

  const activeText = (ROLE_PHRASES[phraseIdx] ?? ROLE_PHRASES[0]!).slice(
    0,
    charCount
  );

  const stats = [
    {
      label: "Flagship Systems",
      value: `${projectsCount}`,
      href: "#projects",
      onJump: onJumpToProjects,
    },
    {
      label: "Research Paper",
      value: "JETIR",
      href: "#research",
      onJump: onJumpToResearch,
    },
    {
      label: "Certifications",
      value: `${certificationsCount}`,
      href: "#certifications",
      onJump: onJumpToResearch,
    },
    {
      label: "Industry Roles",
      value: `${experienceCount}`,
      href: "#experience",
      onJump: onJumpToExperience,
    },
  ];

  return (
    <section
      id="overview"
      className="relative flex min-h-[82vh] scroll-mt-24 flex-col items-center justify-center overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/45 px-5 py-14 text-center sm:px-10"
    >
      <SubtleLinesCanvas />

      <div className="relative z-10 mx-auto max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)]">
          Hello, I&apos;m {profile.name} · {profile.location}
        </p>

        <h1 className="mt-4 font-serif text-3xl font-medium tracking-tight text-[var(--ink-primary)] sm:text-5xl">
          <span className="block">Building Systems as a</span>
          <span className="mt-2 inline-block rounded-md bg-[var(--ink-primary)] px-4 py-1 text-2xl text-[var(--ink-on-accent)] sm:text-4xl">
            <span>{activeText}</span>
            <span className="animate-cursor ml-0.5 font-mono font-normal">
              |
            </span>
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
          {profile.summary}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#projects"
            onClick={(e) => {
              if (onJumpToProjects) {
                e.preventDefault();
                onJumpToProjects();
              }
            }}
            className="editorial-card-lift inline-flex items-center gap-2 rounded bg-[var(--ink-primary)] px-4 py-2.5 text-sm font-medium text-[var(--ink-on-accent)]"
          >
            View Selected Work
            <ArrowUpRight className="editorial-arrow h-4 w-4" aria-hidden="true" />
          </a>
          <Link
            href="/resume"
            className="editorial-card-lift inline-flex items-center gap-2 rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--ink-primary)]"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            View / Print Resume
          </Link>
          <Link
            href="/resume-builder"
            className="editorial-card-lift inline-flex items-center gap-2 rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--ink-primary)]"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            AI Resume Builder
          </Link>
          <a
            href="#contact"
            onClick={(e) => {
              if (onJumpToContact) {
                e.preventDefault();
                onJumpToContact();
              }
            }}
            className="editorial-card-lift inline-flex items-center gap-2 rounded border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2.5 text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Get in Touch
          </a>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 font-mono text-xs text-[var(--ink-muted)]">
          <a
            href={`mailto:${profile.email}`}
            className="underline-offset-4 hover:text-[var(--ink-primary)] hover:underline"
          >
            {profile.email}
          </a>
          <span aria-hidden="true">/</span>
          <a
            href={profile.links.github.href}
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-4 hover:text-[var(--ink-primary)] hover:underline"
          >
            github.com/{profile.links.github.handle}
          </a>
          <span aria-hidden="true">/</span>
          <a
            href={profile.links.linkedin.href}
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-4 hover:text-[var(--ink-primary)] hover:underline"
          >
            linkedin.com/in/{profile.links.linkedin.handle}
          </a>
        </div>

        <dl className="mt-10 grid grid-cols-2 gap-3 text-left sm:grid-cols-4">
          {stats.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => {
                if (item.onJump) {
                  e.preventDefault();
                  item.onJump();
                }
              }}
              className="editorial-card-lift group block rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3"
            >
              <dt className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                <span>{item.label}</span>
                <ArrowUpRight
                  className="editorial-arrow h-3 w-3 opacity-60 group-hover:opacity-100"
                  aria-hidden="true"
                />
              </dt>
              <dd className="mt-1 font-serif text-2xl font-medium text-[var(--ink-primary)] tabular-nums">
                {item.value}
              </dd>
            </a>
          ))}
        </dl>

        <a
          href="#projects"
          onClick={(e) => {
            if (onJumpToProjects) {
              e.preventDefault();
              onJumpToProjects();
            }
          }}
          className="animate-float-gentle mt-8 inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
        >
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          {onJumpToProjects ? "Next Slide" : "Scroll Down"}
        </a>
      </div>
    </section>
  );
}
