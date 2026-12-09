import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getPortfolioContent } from "@/lib/content/store";
import { requirePortfolioSession } from "@/lib/auth/guard";
import { PrintResumeButton } from "@/components/ui/PrintResumeButton";
import { SignOutButton } from "@/components/auth/SignOutButton";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Resume — Dharam Patel",
  description:
    "Print-ready resume of Dharam Patel: Technical Skills, Education, Research Publication, Certifications, Experience, and Projects.",
  robots: { index: false, follow: false },
};

export default async function ResumePage() {
  const session = await requirePortfolioSession("/resume");
  const { content } = await getPortfolioContent();
  const {
    profile,
    skillCategories,
    educationEntries,
    researchPublication,
    certifications,
    experienceEntries,
    projects,
  } = content;
  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] px-4 py-8 text-[var(--ink-primary)] sm:px-8 print:bg-white print:p-0 print:text-black">
      <div className="mx-auto mb-6 flex max-w-4xl flex-wrap items-center justify-between gap-4 print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-muted)] underline-offset-4 hover:text-[var(--ink-primary)] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Portfolio
        </Link>
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="hidden font-mono text-[11px] text-[var(--ink-muted)] sm:inline">
            {session.sub}
          </span>
          <PrintResumeButton />
          <SignOutButton redirectTo="/" />
        </div>
      </div>

      <article className="mx-auto max-w-4xl rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-10 print:max-w-none print:rounded-none print:border-0 print:bg-white print:p-0">
        <header className="border-b border-[var(--border-hairline)] pb-4 text-center">
          <h1 className="font-serif text-3xl font-medium tracking-tight">
            {profile.name}
          </h1>
          <p className="mt-1 font-mono text-xs text-[var(--ink-secondary)] print:text-neutral-700">
            <a href={`mailto:${profile.email}`} className="hover:underline">
              {profile.email}
            </a>{" "}
            |{" "}
            <a
              href={profile.links.linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              LinkedIn: {profile.links.linkedin.handle}
            </a>{" "}
            |{" "}
            <a
              href={profile.links.github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              GitHub: {profile.links.github.handle}
            </a>{" "}
            |{" "}
            <a href={profile.phoneHref} className="hover:underline">
              {profile.phone}
            </a>
          </p>
        </header>

        <section className="mt-5">
          <h2 className="border-b border-[var(--border-hairline)] pb-1 font-mono text-xs font-medium uppercase tracking-wider">
            Technical Skills
          </h2>
          <dl className="mt-2.5 space-y-1 text-xs leading-relaxed">
            {skillCategories.map((cat) => (
              <div key={cat.id} className="flex flex-wrap gap-1.5">
                <dt className="font-semibold">{cat.category}:</dt>
                <dd className="text-[var(--ink-secondary)] print:text-neutral-800">
                  {cat.items.join(", ")}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-5">
          <h2 className="border-b border-[var(--border-hairline)] pb-1 font-mono text-xs font-medium uppercase tracking-wider">
            Education
          </h2>
          <div className="mt-2.5 space-y-2 text-xs">
            {educationEntries.map((edu) => (
              <div
                key={edu.id}
                className="flex flex-col justify-between gap-0.5 sm:flex-row"
              >
                <div>
                  <p className="font-semibold">{edu.institution}</p>
                  <p className="italic text-[var(--ink-secondary)] print:text-neutral-700">
                    {edu.degree}
                  </p>
                </div>
                <div className="font-mono text-[11px] text-[var(--ink-muted)] sm:text-right print:text-neutral-600">
                  <p>{edu.dates}</p>
                  <p>{edu.location}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-5">
          <h2 className="border-b border-[var(--border-hairline)] pb-1 font-mono text-xs font-medium uppercase tracking-wider">
            Achievements & Research
          </h2>
          <div className="mt-2.5 text-xs">
            <p className="font-semibold">Publication of Research Paper</p>
            <p className="mt-0.5">
              <a
                href={researchPublication.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-2 hover:underline"
              >
                {researchPublication.title}
              </a>{" "}
              <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                ({researchPublication.venue}, {researchPublication.confirmationId})
              </span>
            </p>
            <p className="mt-2.5 font-semibold">Certifications</p>
            <ul className="mt-1 space-y-1 text-[var(--ink-secondary)] print:text-neutral-800">
              {certifications.map((cert) => (
                <li key={cert.id}>
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[var(--ink-primary)] underline-offset-2 hover:underline print:text-black"
                  >
                    {cert.title}
                  </a>
                  : {cert.topics.join(", ")}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mt-5">
          <h2 className="border-b border-[var(--border-hairline)] pb-1 font-mono text-xs font-medium uppercase tracking-wider">
            Experience
          </h2>
          <div className="mt-2.5 space-y-3 text-xs">
            {experienceEntries.map((exp) => (
              <div key={exp.id}>
                <div className="flex flex-col justify-between sm:flex-row">
                  <p className="font-semibold">
                    {exp.role} —{" "}
                    <span className="font-normal italic">{exp.company}</span>
                  </p>
                  <p className="font-mono text-[11px] text-[var(--ink-muted)] print:text-neutral-600">
                    {exp.dates} · {exp.mode}
                  </p>
                </div>
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[var(--ink-secondary)] print:text-neutral-800">
                  {exp.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-5">
          <h2 className="border-b border-[var(--border-hairline)] pb-1 font-mono text-xs font-medium uppercase tracking-wider">
            Projects
          </h2>
          <div className="mt-2.5 space-y-3 text-xs">
            {projects.map((proj) => (
              <div key={proj.slug}>
                <div className="flex flex-col justify-between sm:flex-row">
                  <p className="font-semibold">
                    {proj.title}{" "}
                    <span className="font-normal text-[var(--ink-muted)]">
                      | {proj.stack.join(", ")}
                    </span>
                  </p>
                  <p className="font-mono text-[11px] text-[var(--ink-muted)] print:text-neutral-600">
                    {proj.date}
                  </p>
                </div>
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[var(--ink-secondary)] print:text-neutral-800">
                  {proj.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
