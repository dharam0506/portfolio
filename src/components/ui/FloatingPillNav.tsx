"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";

const navItems = [
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Research", href: "/#research" },
  { label: "Education", href: "/#education" },
  { label: "Contact", href: "/#contact" },
];

export function FloatingPillNav() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 140);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <ScrollProgressBar />
      <header
        className={`fixed inset-x-0 top-4 z-40 flex justify-center px-4 transition-all duration-300 print:hidden ${
          visible
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-4 opacity-0"
        }`}
      >
        <nav
          aria-label="Floating navigation"
          className="flex flex-wrap items-center justify-center gap-3 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)]/95 px-5 py-2 shadow-sm sm:gap-4"
        >
          <Link
            href="/"
            className="font-serif text-sm font-medium text-[var(--ink-primary)]"
          >
            Dharam Patel
          </Link>

          <span
            aria-hidden="true"
            className="hidden h-3.5 w-px bg-[var(--border-hairline)] md:inline-block"
          />

          <div className="hidden items-center gap-4 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="editorial-link-sweep text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <span
            aria-hidden="true"
            className="h-3.5 w-px bg-[var(--border-hairline)]"
          />

          <div className="flex items-center gap-2">
            <Link
              href="/resume-builder"
              className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
            >
              AI Resume
            </Link>
            <Link
              href="/resume"
              className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-primary)] hover:bg-[var(--bg-recessed)]"
            >
              Resume
            </Link>
            <Link
              href="/login"
              className="rounded-full bg-[var(--ink-primary)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-on-accent)] hover:opacity-90"
            >
              Login
            </Link>
          </div>
        </nav>
      </header>
    </>
  );
}
