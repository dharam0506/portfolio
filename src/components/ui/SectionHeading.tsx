interface SectionHeadingProps {
  index: string;
  title: string;
  subtitle?: string;
}

export function SectionHeading({
  index,
  title,
  subtitle,
}: SectionHeadingProps) {
  return (
    <div className="mb-8 border-b border-[var(--border-hairline)] pb-4">
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-xs tracking-widest text-[var(--ink-muted)] tabular-nums">
          {index}
        </span>
        <h2 className="font-serif text-2xl font-medium tracking-tight text-[var(--ink-primary)] sm:text-3xl">
          {title}
        </h2>
      </div>
      {subtitle ? (
        <p className="mt-1.5 max-w-2xl text-sm text-[var(--ink-secondary)]">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
