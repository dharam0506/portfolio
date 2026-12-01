import type { ReactNode } from "react";

interface EditorialBadgeProps {
  children: ReactNode;
  variant?: "recessed" | "solid" | "outline";
  className?: string;
}

export function EditorialBadge({
  children,
  variant = "recessed",
  className = "",
}: EditorialBadgeProps) {
  const styles = {
    recessed:
      "editorial-pill-hover bg-[var(--bg-recessed)] text-[var(--ink-primary)] border-[var(--border-hairline)]",
    solid:
      "bg-[var(--ink-primary)] text-[var(--ink-on-accent)] border-[var(--ink-primary)]",
    outline:
      "bg-transparent text-[var(--ink-secondary)] border-[var(--border-strong)]",
  }[variant];

  return (
    <span
      className={`inline-flex items-center rounded border px-2 py-0.5 font-mono text-[11px] leading-tight tabular-nums ${styles} ${className}`}
    >
      {children}
    </span>
  );
}
