import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[var(--bg-canvas)] px-6 text-center text-[var(--ink-primary)]">
      <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)]">
        404 · Page Not Found
      </p>
      <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight">
        This page could not be found.
      </h1>
      <p className="mt-2 max-w-md text-sm text-[var(--ink-secondary)]">
        The route you requested does not exist on this portfolio.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 rounded bg-[var(--ink-primary)] px-4 py-2 font-mono text-xs font-medium text-[var(--ink-on-accent)] transition-opacity hover:opacity-90"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Return Home
      </Link>
    </main>
  );
}
