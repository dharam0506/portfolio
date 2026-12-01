interface HairlineDividerProps {
  className?: string;
}

export function HairlineDivider({ className = "" }: HairlineDividerProps) {
  return (
    <hr
      aria-hidden="true"
      className={`border-0 border-t border-[var(--border-hairline)] ${className}`}
    />
  );
}
