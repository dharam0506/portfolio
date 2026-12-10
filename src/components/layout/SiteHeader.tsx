import Link from "next/link";
import { profile } from "@/data";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";
import { AuthHeaderActions } from "@/components/auth/AuthHeaderActions";

const navItems = [
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Research", href: "/#research" },
  { label: "Education", href: "/#education" },
  { label: "Contact", href: "/#contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/95 print:hidden">
      <ScrollProgressBar />
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <Link
          href="/"
          className="font-serif text-lg font-medium tracking-tight text-[var(--ink-primary)]"
        >
          {profile.name}
          <span className="font-mono text-xs text-[var(--ink-muted)]">.</span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 md:flex"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="editorial-link-sweep text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/resume-builder"
            className="hidden rounded border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1.5 font-mono text-xs text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] sm:inline-flex"
          >
            AI Resume
          </Link>
          <Link
            href="/resume"
            className="rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-recessed)]"
          >
            Resume
          </Link>
          <AuthHeaderActions />
        </div>
      </div>
    </header>
  );
}
