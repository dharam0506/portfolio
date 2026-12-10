import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { getPortfolioContent } from "@/lib/content/store";
import { requirePortfolioSession } from "@/lib/auth/guard";
import { PrintResumeButton } from "@/components/ui/PrintResumeButton";
import { SignOutButton } from "@/components/auth/SignOutButton";
import { ResumeDocument } from "@/components/resume/ResumeDocument";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Resume — Dharam Patel",
  description:
    "Print-ready resume of Dharam Patel: Technical Skills, Education, Research Publication, Certifications, Experience, and Projects.",
  robots: { index: false, follow: false },
};

export default async function ResumePage() {
  const session = await requirePortfolioSession("/resume");
  const { content } = await getPortfolioContent();

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] px-4 py-8 text-[var(--ink-primary)] sm:px-8 print:bg-white print:p-0 print:text-black">
      <div className="mx-auto mb-6 flex max-w-4xl flex-wrap items-center justify-between gap-4 print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-muted)] underline-offset-4 hover:text-[var(--ink-primary)] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Portfolio
        </Link>
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="hidden font-mono text-[11px] text-[var(--ink-muted)] sm:inline">
            {session.sub}
          </span>
          <Link
            href="/resume-builder"
            className="inline-flex items-center gap-1.5 rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-recessed)]"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Build Your Own with AI
          </Link>
          <PrintResumeButton />
          <SignOutButton redirectTo="/" />
        </div>
      </div>

      <ResumeDocument data={content} />
    </div>
  );
}
