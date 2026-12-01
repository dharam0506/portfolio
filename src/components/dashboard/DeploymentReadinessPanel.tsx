import Link from "next/link";
import type { DeploymentReadinessSnapshot } from "@/lib/dashboard/diagnostics";
import { EditorialBadge } from "@/components/ui/EditorialBadge";

interface DeploymentReadinessPanelProps {
  readiness: DeploymentReadinessSnapshot;
}

export function DeploymentReadinessPanel({
  readiness,
}: DeploymentReadinessPanelProps) {
  return (
    <section className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
      <div className="flex items-baseline justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
        <h2 className="font-serif text-xl font-medium text-[var(--ink-primary)]">
          02 · Deployment & Env Readiness
        </h2>
        <EditorialBadge variant="recessed">
          {readiness.vercelEnv} · {readiness.commitSha}
        </EditorialBadge>
      </div>

      <ul className="mt-4 divide-y divide-[var(--border-hairline)] text-xs">
        {readiness.envFlags.map((flag) => (
          <li
            key={flag.label}
            className="flex items-center justify-between gap-3 py-2.5"
          >
            <span className="font-mono text-[var(--ink-primary)]">
              {flag.label}
            </span>
            <EditorialBadge variant={flag.configured ? "solid" : "outline"}>
              {flag.configured
                ? "Configured"
                : flag.required
                  ? "Missing"
                  : "Optional"}
            </EditorialBadge>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex flex-wrap gap-3 border-t border-[var(--border-hairline)] pt-3 font-mono text-xs text-[var(--ink-muted)]">
        <Link href="/robots.txt" className="underline-offset-4 hover:underline">
          /robots.txt
        </Link>
        <Link
          href="/sitemap.xml"
          className="underline-offset-4 hover:underline"
        >
          /sitemap.xml
        </Link>
        <Link
          href="/opengraph-image"
          className="underline-offset-4 hover:underline"
        >
          /opengraph-image
        </Link>
      </div>
    </section>
  );
}
