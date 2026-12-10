import Link from "next/link";
import { profile } from "@/data";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] print:hidden">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 py-8 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center sm:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-serif text-sm font-medium text-[var(--ink-primary)]">
            {profile.name}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-mono">{profile.location}</span>
          <span aria-hidden="true">·</span>
          <span>© {new Date().getFullYear()}</span>
        </div>

        <div className="flex flex-wrap items-center gap-4 font-mono">
          <a
            href={profile.links.github.href}
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-4 hover:text-[var(--ink-primary)] hover:underline"
          >
            GitHub
          </a>
          <a
            href={profile.links.linkedin.href}
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-4 hover:text-[var(--ink-primary)] hover:underline"
          >
            LinkedIn
          </a>
          <Link
            href="/resume-builder"
            className="underline-offset-4 hover:text-[var(--ink-primary)] hover:underline"
          >
            AI Resume Builder
          </Link>
          <Link
            href="/resume"
            className="underline-offset-4 hover:text-[var(--ink-primary)] hover:underline"
          >
            Print Resume
          </Link>
          <Link
            href="/login?next=/dashboard"
            className="underline-offset-4 hover:text-[var(--ink-primary)] hover:underline"
          >
            Owner Login
          </Link>
          <a
            href="#top"
            className="underline-offset-4 hover:text-[var(--ink-primary)] hover:underline"
          >
            Top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
