import type { PortfolioInventorySnapshot } from "@/lib/dashboard/diagnostics";
import { EditorialBadge } from "@/components/ui/EditorialBadge";

interface PortfolioInventoryPanelProps {
  inventory: PortfolioInventorySnapshot;
}

export function PortfolioInventoryPanel({
  inventory,
}: PortfolioInventoryPanelProps) {
  const rows = [
    {
      label: "Projects",
      value: `${inventory.projectsCount} total`,
      detail: `${inventory.projectsWithGithub}/${inventory.projectsCount} GitHub links`,
    },
    {
      label: "Experience",
      value: `${inventory.experienceCount} roles`,
      detail: `${inventory.experienceWithProof}/${inventory.experienceCount} Drive proofs`,
    },
    {
      label: "Education",
      value: `${inventory.educationCount} degrees`,
      detail: "M.Sc-IT, B.Sc-IT, Diploma",
    },
    {
      label: "Certifications",
      value: `${inventory.certificationsCount} credentials`,
      detail: `${inventory.certificationsWithUrl}/${inventory.certificationsCount} Drive links`,
    },
    {
      label: "Technical Skills",
      value: `${inventory.skillCategoriesCount} categories`,
      detail: `${inventory.totalSkillsCount} listed skills`,
    },
    {
      label: "Research Paper",
      value: inventory.researchConfirmationId,
      detail: inventory.researchUrlPresent ? "JETIR link active" : "Missing URL",
    },
  ];

  return (
    <section className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
      <div className="flex items-baseline justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
        <h2 className="font-serif text-xl font-medium text-[var(--ink-primary)]">
          01 · Portfolio & Resume Inventory
        </h2>
        <EditorialBadge variant="recessed">src/data/*</EditorialBadge>
      </div>

      <dl className="mt-4 divide-y divide-[var(--border-hairline)] text-sm">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex flex-wrap items-baseline justify-between gap-2 py-2.5"
          >
            <dt className="font-medium text-[var(--ink-primary)]">
              {row.label}
            </dt>
            <dd className="flex items-center gap-3 font-mono text-xs text-[var(--ink-secondary)] tabular-nums">
              <span>{row.value}</span>
              <span className="text-[var(--ink-muted)]">({row.detail})</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
