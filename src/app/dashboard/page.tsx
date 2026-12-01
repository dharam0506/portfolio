import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { requirePortfolioSession } from "@/lib/auth/guard";
import { isDatabaseConfigured } from "@/lib/db/neon";
import { getPortfolioContent, listContactMessages } from "@/lib/content/store";
import {
  getContactEndpointSnapshot,
  getDeploymentReadinessSnapshot,
  getPortfolioInventorySnapshot,
} from "@/lib/dashboard/diagnostics";
import { DashboardEditor } from "@/components/dashboard/DashboardEditor";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const session = await requirePortfolioSession("/dashboard");
  const { content, source } = await getPortfolioContent();
  const databaseConfigured = isDatabaseConfigured();
  const messages = databaseConfigured
    ? await listContactMessages().catch(() => [])
    : [];
  const inventory = getPortfolioInventorySnapshot();
  const readiness = getDeploymentReadinessSnapshot();
  const contact = getContactEndpointSnapshot();

  return (
    <main className="mx-auto max-w-5xl px-5 py-10 sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-6">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-muted)] underline-offset-4 hover:text-[var(--ink-primary)] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Public Portfolio
          </Link>
          <h1 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[var(--ink-primary)]">
            Owner Portfolio Dashboard
          </h1>
          <p className="mt-1 text-sm text-[var(--ink-secondary)]">
            Edit portfolio content in Neon Postgres, read Contact Inbox
            messages, and manage your Google session.
          </p>
        </div>
      </div>

      <div className="mt-8">
        <DashboardEditor
          initialContent={content}
          initialSource={source}
          databaseConfigured={databaseConfigured}
          initialMessages={messages}
          inventory={inventory}
          readiness={readiness}
          contact={contact}
          sessionEmail={session.sub}
          sessionExpiresAt={new Date(session.exp * 1000).toISOString()}
        />
      </div>
    </main>
  );
}
