"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, LogOut } from "lucide-react";
import { profile } from "@/data";
import { EditorialBadge } from "@/components/ui/EditorialBadge";

interface SessionControlsPanelProps {
  email: string;
  expiresAtIso: string;
}

export function SessionControlsPanel({
  email,
  expiresAtIso,
}: SessionControlsPanelProps) {
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);

  async function handleSignOut() {
    setSigningOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      router.push("/login");
      router.refresh();
    }
  }

  return (
    <section className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
      <div className="flex items-baseline justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
        <h2 className="font-serif text-xl font-medium text-[var(--ink-primary)]">
          04 · Profile Links & Session
        </h2>
        <EditorialBadge variant="solid">Authenticated</EditorialBadge>
      </div>

      <dl className="mt-4 space-y-2 text-xs">
        <div className="flex flex-wrap justify-between gap-2">
          <dt className="font-mono text-[var(--ink-muted)]">Signed in as</dt>
          <dd className="font-mono text-[var(--ink-primary)]">{email}</dd>
        </div>
        <div className="flex flex-wrap justify-between gap-2">
          <dt className="font-mono text-[var(--ink-muted)]">Session expires</dt>
          <dd className="font-mono text-[var(--ink-secondary)] tabular-nums">
            {expiresAtIso}
          </dd>
        </div>
      </dl>

      <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-4 font-mono text-xs">
        <Link
          href="/"
          className="rounded border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 text-[var(--ink-primary)] hover:bg-[var(--bg-recessed)]"
        >
          Public Portfolio
        </Link>
        <Link
          href="/resume"
          className="rounded border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 text-[var(--ink-primary)] hover:bg-[var(--bg-recessed)]"
        >
          Print Resume
        </Link>
        <a
          href={profile.links.github.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[var(--ink-secondary)] underline-offset-4 hover:text-[var(--ink-primary)] hover:underline"
        >
          GitHub
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
        <a
          href={profile.links.linkedin.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[var(--ink-secondary)] underline-offset-4 hover:text-[var(--ink-primary)] hover:underline"
        >
          LinkedIn
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      <div className="mt-5 border-t border-[var(--border-hairline)] pt-4">
        <button
          type="button"
          onClick={handleSignOut}
          disabled={signingOut}
          className="inline-flex items-center gap-2 rounded bg-[var(--ink-primary)] px-4 py-2 font-mono text-xs font-medium text-[var(--ink-on-accent)] transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
          {signingOut ? "Signing Out..." : "Sign Out"}
        </button>
      </div>
    </section>
  );
}
