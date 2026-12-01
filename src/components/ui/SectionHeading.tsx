"use client";

import { useEffect, useRef, useState } from "react";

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
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="mb-8 pb-4">
      <div className="flex items-baseline gap-3">
        <span
          className={`font-mono text-xs tracking-widest text-[var(--ink-muted)] tabular-nums transition-all duration-500 ${
            inView ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"
          }`}
        >
          {index}
        </span>
        <h2
          className={`font-serif text-2xl font-medium tracking-tight text-[var(--ink-primary)] transition-all duration-500 sm:text-3xl ${
            inView ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
          }`}
        >
          {title}
        </h2>
      </div>
      {subtitle ? (
        <p
          className={`mt-1.5 max-w-2xl text-sm text-[var(--ink-secondary)] transition-all delay-100 duration-500 ${
            inView ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
          }`}
        >
          {subtitle}
        </p>
      ) : null}
      <div className="mt-4 h-px w-full overflow-hidden bg-[var(--border-hairline)]">
        <div
          className={`h-full bg-[var(--ink-primary)]/45 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] origin-left ${
            inView ? "scale-x-100" : "scale-x-0"
          }`}
        />
      </div>
    </div>
  );
}
