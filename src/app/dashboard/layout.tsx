import type { Metadata } from "next";
import type { ReactNode } from "react";
import { requirePortfolioSession } from "@/lib/auth/guard";

export const metadata: Metadata = {
  title: "Owner Dashboard — Dharam Patel",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requirePortfolioSession("/dashboard");

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      {children}
    </div>
  );
}
