import type { ReactNode } from "react";
import { FloatingPillNav } from "@/components/ui/FloatingPillNav";
import { SiteFooter } from "./SiteFooter";
import { EditorialIndexRail } from "./EditorialIndexRail";

const railSections = [
  { id: "overview", index: "01", label: "Overview" },
  { id: "projects", index: "02", label: "Projects" },
  { id: "experience", index: "03", label: "Experience" },
  { id: "skills", index: "04", label: "Technical Skills" },
  { id: "research", index: "05", label: "Research & Certs" },
  { id: "education", index: "06", label: "Education" },
  { id: "contact", index: "07", label: "Contact" },
];

interface EditorialShellProps {
  children: ReactNode;
}

export function EditorialShell({ children }: EditorialShellProps) {
  return (
    <div id="top" className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <FloatingPillNav />

      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:grid lg:grid-cols-[220px_1fr] lg:gap-12 lg:py-14">
        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--ink-muted)]">
                Index
              </p>
              <EditorialIndexRail sections={railSections} />
            </div>

            <div className="border-t border-[var(--border-hairline)] pt-4 font-mono text-[11px] leading-relaxed text-[var(--ink-muted)]">
              <p>Mumbai, IN</p>
              <p className="mt-1">M.Sc-IT · B.Sc-IT</p>
            </div>
          </div>
        </aside>

        <main className="min-w-0 space-y-20">{children}</main>
      </div>

      <SiteFooter />
    </div>
  );
}
