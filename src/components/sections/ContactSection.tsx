import { ArrowUpRight } from "lucide-react";
import { profile as defaultProfile } from "@/data";
import type { ProfileInfo } from "@/types/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/forms/ContactForm";

interface ContactSectionProps {
  profile?: ProfileInfo;
}

export function ContactSection({
  profile = defaultProfile,
}: ContactSectionProps) {
  return (
    <section id="contact" className="scroll-mt-24">
      <SectionHeading
        index="07"
        title="Contact"
        subtitle="Open to full-stack, AI/LLM engineering, and data systems opportunities."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-5">
          <div className="editorial-card-lift rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              Direct Email
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-1 block font-mono text-sm text-[var(--ink-primary)] underline-offset-4 hover:underline"
            >
              {profile.email}
            </a>
          </div>

          <div className="editorial-card-lift rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              Phone
            </p>
            <a
              href={profile.phoneHref}
              className="mt-1 block font-mono text-sm text-[var(--ink-primary)] underline-offset-4 hover:underline"
            >
              {profile.phone}
            </a>
          </div>

          <div className="editorial-card-lift rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              Profiles
            </p>
            <div className="mt-2 flex flex-col gap-2 font-mono text-xs">
              <a
                href={profile.links.github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--ink-primary)] underline-offset-4 hover:underline"
              >
                GitHub ({profile.links.github.handle})
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={profile.links.linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--ink-primary)] underline-offset-4 hover:underline"
              >
                LinkedIn ({profile.links.linkedin.handle})
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
