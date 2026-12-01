"use client";

import { Printer } from "lucide-react";

export function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded bg-[var(--ink-primary)] px-3.5 py-2 font-mono text-xs font-medium text-[var(--ink-on-accent)] transition-opacity hover:opacity-90 print:hidden"
    >
      <Printer className="h-3.5 w-3.5" aria-hidden="true" />
      Print / Save PDF
    </button>
  );
}
