import type { AtsResumeData } from "@/lib/ai/schema";

interface ResumeDocumentProps {
  data: AtsResumeData;
  emptyHint?: string;
}

function safeHref(url: string | undefined): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("mailto:") ||
    trimmed.startsWith("tel:")
  ) {
    return trimmed;
  }
  return null;
}

export function ResumeDocument({ data, emptyHint }: ResumeDocumentProps) {
  const {
    profile,
    skillCategories,
    educationEntries,
    researchPublication,
    certifications,
    experienceEntries,
    projects,
  } = data;

  const linkedinHref = safeHref(profile.links?.linkedin?.href);
  const githubHref = safeHref(profile.links?.github?.href);
  const websiteHref = safeHref(profile.links?.website?.href);
  const phoneHref =
    safeHref(profile.phoneHref) ??
    (profile.phone ? `tel:${profile.phone.replace(/\s+/g, "")}` : null);

  const hasContent =
    skillCategories.length > 0 ||
    educationEntries.length > 0 ||
    experienceEntries.length > 0 ||
    projects.length > 0 ||
    certifications.length > 0 ||
    Boolean(profile.summary);

  return (
    <article className="mx-auto max-w-4xl rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 text-[var(--ink-primary)] sm:p-10 print:max-w-none print:rounded-none print:border-0 print:bg-white print:p-0 print:text-black">
      <header className="border-b border-[var(--border-hairline)] pb-4 text-center print:border-neutral-300">
        <h1 className="font-serif text-3xl font-medium tracking-tight">
          {profile.name}
        </h1>
        {profile.roleTitle ? (
          <p className="mt-1 font-mono text-xs text-[var(--ink-secondary)] print:text-neutral-700">
            {profile.roleTitle}
            {profile.location ? ` · ${profile.location}` : ""}
          </p>
        ) : null}

        <p className="mt-1.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-mono text-xs text-[var(--ink-secondary)] print:text-neutral-700">
          {profile.email ? (
            <a href={`mailto:${profile.email}`} className="hover:underline">
              {profile.email}
            </a>
          ) : null}
          {profile.email && linkedinHref ? <span aria-hidden="true">|</span> : null}
          {linkedinHref && profile.links?.linkedin ? (
            <a
              href={linkedinHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              LinkedIn: {profile.links.linkedin.handle}
            </a>
          ) : null}
          {(profile.email || linkedinHref) && githubHref ? (
            <span aria-hidden="true">|</span>
          ) : null}
          {githubHref && profile.links?.github ? (
            <a
              href={githubHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              GitHub: {profile.links.github.handle}
            </a>
          ) : null}
          {websiteHref && profile.links?.website ? (
            <>
              <span aria-hidden="true">|</span>
              <a
                href={websiteHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                {profile.links.website.handle}
              </a>
            </>
          ) : null}
          {profile.phone && phoneHref ? (
            <>
              <span aria-hidden="true">|</span>
              <a href={phoneHref} className="hover:underline">
                {profile.phone}
              </a>
            </>
          ) : null}
        </p>
      </header>

      {!hasContent && emptyHint ? (
        <p className="mt-6 text-center font-mono text-xs text-[var(--ink-muted)]">
          {emptyHint}
        </p>
      ) : null}

      {profile.summary ? (
        <section className="mt-5">
          <h2 className="border-b border-[var(--border-hairline)] pb-1 font-mono text-xs font-medium uppercase tracking-wider print:border-neutral-300">
            Professional Summary
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)] print:text-neutral-800">
            {profile.summary}
          </p>
        </section>
      ) : null}

      {skillCategories.length > 0 ? (
        <section className="mt-5">
          <h2 className="border-b border-[var(--border-hairline)] pb-1 font-mono text-xs font-medium uppercase tracking-wider print:border-neutral-300">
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
      ) : null}

      {educationEntries.length > 0 ? (
        <section className="mt-5">
          <h2 className="border-b border-[var(--border-hairline)] pb-1 font-mono text-xs font-medium uppercase tracking-wider print:border-neutral-300">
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
                    {edu.grade ? ` · ${edu.grade}` : ""}
                  </p>
                </div>
                <div className="font-mono text-[11px] text-[var(--ink-muted)] sm:text-right print:text-neutral-600">
                  {edu.dates ? <p>{edu.dates}</p> : null}
                  {edu.location ? <p>{edu.location}</p> : null}
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {researchPublication || certifications.length > 0 ? (
        <section className="mt-5">
          <h2 className="border-b border-[var(--border-hairline)] pb-1 font-mono text-xs font-medium uppercase tracking-wider print:border-neutral-300">
            Achievements &amp; Research
          </h2>
          <div className="mt-2.5 text-xs">
            {researchPublication ? (
              <>
                <p className="font-semibold">Publication of Research Paper</p>
                <p className="mt-0.5">
                  {safeHref(researchPublication.url) ? (
                    <a
                      href={safeHref(researchPublication.url)!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline-offset-2 hover:underline"
                    >
                      {researchPublication.title}
                    </a>
                  ) : (
                    <span>{researchPublication.title}</span>
                  )}{" "}
                  {researchPublication.venue || researchPublication.confirmationId ? (
                    <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                      (
                      {[researchPublication.venue, researchPublication.confirmationId]
                        .filter(Boolean)
                        .join(", ")}
                      )
                    </span>
                  ) : null}
                </p>
              </>
            ) : null}

            {certifications.length > 0 ? (
              <>
                <p className={researchPublication ? "mt-2.5 font-semibold" : "font-semibold"}>
                  Certifications
                </p>
                <ul className="mt-1 space-y-1 text-[var(--ink-secondary)] print:text-neutral-800">
                  {certifications.map((cert) => {
                    const certUrl = safeHref(cert.url);
                    return (
                      <li key={cert.id}>
                        {certUrl ? (
                          <a
                            href={certUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-[var(--ink-primary)] underline-offset-2 hover:underline print:text-black"
                          >
                            {cert.title}
                          </a>
                        ) : (
                          <span className="font-medium text-[var(--ink-primary)] print:text-black">
                            {cert.title}
                          </span>
                        )}
                        {cert.topics.length > 0 ? `: ${cert.topics.join(", ")}` : ""}
                      </li>
                    );
                  })}
                </ul>
              </>
            ) : null}
          </div>
        </section>
      ) : null}

      {experienceEntries.length > 0 ? (
        <section className="mt-5">
          <h2 className="border-b border-[var(--border-hairline)] pb-1 font-mono text-xs font-medium uppercase tracking-wider print:border-neutral-300">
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
                  {exp.dates || exp.mode ? (
                    <p className="font-mono text-[11px] text-[var(--ink-muted)] print:text-neutral-600">
                      {[exp.dates, exp.mode].filter(Boolean).join(" · ")}
                    </p>
                  ) : null}
                </div>
                {exp.highlights.length > 0 ? (
                  <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[var(--ink-secondary)] print:text-neutral-800">
                    {exp.highlights.map((item, idx) => (
                      <li key={`${exp.id}-${idx}`}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {projects.length > 0 ? (
        <section className="mt-5">
          <h2 className="border-b border-[var(--border-hairline)] pb-1 font-mono text-xs font-medium uppercase tracking-wider print:border-neutral-300">
            Projects
          </h2>
          <div className="mt-2.5 space-y-3 text-xs">
            {projects.map((proj) => (
              <div key={proj.slug}>
                <div className="flex flex-col justify-between sm:flex-row">
                  <p className="font-semibold">
                    {proj.title}
                    {proj.stack.length > 0 ? (
                      <span className="font-normal text-[var(--ink-muted)]">
                        {" "}
                        | {proj.stack.join(", ")}
                      </span>
                    ) : null}
                  </p>
                  {proj.date ? (
                    <p className="font-mono text-[11px] text-[var(--ink-muted)] print:text-neutral-600">
                      {proj.date}
                    </p>
                  ) : null}
                </div>
                {proj.highlights.length > 0 ? (
                  <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[var(--ink-secondary)] print:text-neutral-800">
                    {proj.highlights.map((item, idx) => (
                      <li key={`${proj.slug}-${idx}`}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </article>
  );
}
