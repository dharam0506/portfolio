import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, Lock } from "lucide-react";
import { getPortfolioSession, sanitizeNextPath } from "@/lib/auth/guard";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Sign In — Dharam Patel",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

interface LoginPageProps {
  searchParams: Promise<{ next?: string; error?: string }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { next, error } = await searchParams;
  const existingSession = await getPortfolioSession();
  const defaultTarget =
    existingSession?.role === "owner" ? "/dashboard" : "/resume";
  const safeNext = sanitizeNextPath(next, defaultTarget);

  if (existingSession && !error) {
    if (!(safeNext.startsWith("/dashboard") && existingSession.role !== "owner")) {
      const resolvedTarget =
        existingSession.role === "owner" && safeNext === "/resume"
          ? "/dashboard"
          : safeNext;
      redirect(resolvedTarget);
    }
  }

  return (
    <div className="flex min-h-screen flex-col justify-between bg-[var(--bg-canvas)] px-5 py-10 text-[var(--ink-primary)]">
      <div className="mx-auto w-full max-w-md">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-muted)] underline-offset-4 hover:text-[var(--ink-primary)] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Portfolio
        </Link>

        <div className="mt-8 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-7">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)]">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            Google Sign-In
          </div>

          <h1 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[var(--ink-primary)]">
            Access Resume &amp; Console
          </h1>

          <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
            Sign in with Google to view and print the full resume, or sign in as
            the portfolio owner to manage content.
          </p>

          <div className="mt-6 border-t border-[var(--border-hairline)] pt-6">
            <LoginForm nextPath={safeNext} errorCode={error} />
          </div>
        </div>
      </div>

      <footer className="mx-auto mt-10 w-full max-w-md text-center font-mono text-[11px] text-[var(--ink-muted)]">
        Google OAuth 2.0 + HTTP-only session · No indexing
      </footer>
    </div>
  );
}
