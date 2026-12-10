import type { Metadata } from "next";
import { requirePortfolioSession } from "@/lib/auth/guard";
import { isAiConfigured } from "@/lib/ai/client";
import { ResumeBuilderStudio } from "@/components/ai/ResumeBuilderStudio";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "AI ATS Resume Builder — Dharam Patel",
  description:
    "Interactive AI ATS Resume Builder powered by RAG and LLM optimization with downloadable single-column PDF export.",
  robots: { index: false, follow: false },
};

export default async function ResumeBuilderPage() {
  const session = await requirePortfolioSession("/resume-builder");

  return (
    <ResumeBuilderStudio
      userEmail={session.sub}
      userName={session.name}
      aiConfigured={isAiConfigured()}
    />
  );
}
