"use client";

import { useEffect, useState } from "react";

export function EditorialPreloader() {
  const [phase, setPhase] = useState<"show" | "exit" | "done">("show");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || sessionStorage.getItem("dharam_intro_seen")) {
      setPhase("done");
      return;
    }

    sessionStorage.setItem("dharam_intro_seen", "1");

    const t1 = window.setTimeout(() => setProgress(45), 60);
    const t2 = window.setTimeout(() => setProgress(100), 380);
    const t3 = window.setTimeout(() => setPhase("exit"), 850);
    const t4 = window.setTimeout(() => setPhase("done"), 1350);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 flex flex-col justify-between bg-[var(--ink-primary)] px-6 py-10 text-[var(--bg-canvas)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-12 print:hidden ${
        phase === "exit"
          ? "-translate-y-full opacity-0"
          : "translate-y-0 opacity-100"
      }`}
    >
      <div className="flex items-center justify-between font-mono text-xs text-[var(--bg-canvas)]/70">
        <span>00 · PORTFOLIO MONOGRAPH</span>
        <span>MUMBAI, IN</span>
      </div>

      <div className="mx-auto w-full max-w-xl">
        <p className="font-mono text-xs uppercase tracking-widest text-[var(--bg-canvas)]/75">
          Full-Stack &amp; AI/LLM Engineer
        </p>
        <h2 className="mt-2 font-serif text-4xl font-medium tracking-tight text-[var(--bg-canvas)] sm:text-5xl">
          Dharam Patel
        </h2>

        <div className="mt-6 h-[2px] w-full overflow-hidden bg-[var(--bg-canvas)]/20">
          <div
            className="h-full bg-[var(--bg-canvas)] transition-[width] duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-[var(--bg-canvas)]/70 tabular-nums">
          <span>Loading selected work &amp; research</span>
          <span>{progress}%</span>
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-[11px] text-[var(--bg-canvas)]/60">
        <span>BI-Kitchen · TradeLogX · RNNs · Legal AI</span>
        <span>JETIR2601208</span>
      </div>
    </div>
  );
}
