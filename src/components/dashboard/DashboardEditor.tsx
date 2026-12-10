"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import type { PortfolioContent } from "@/lib/content/schema";
import type { StoredContactMessage } from "@/lib/content/store";
import type { StoredUserResume } from "@/lib/ai/store";
import { EditorialBadge } from "@/components/ui/EditorialBadge";

type TabId =
  | "profile"
  | "projects"
  | "experience"
  | "credentials"
  | "inbox"
  | "resumes";

interface DashboardEditorProps {
  initialContent: PortfolioContent;
  initialSource: "firestore" | "default";
  databaseConfigured: boolean;
  initialMessages: StoredContactMessage[];
  initialUserResumes: StoredUserResume[];
  sessionEmail: string;
}

const TABS: { id: TabId; label: string }[] = [
  { id: "profile", label: "Profile & Bio" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience & Skills" },
  { id: "credentials", label: "Research, Certs & Edu" },
  { id: "inbox", label: "Contact Inbox" },
  { id: "resumes", label: "AI Resumes" },
];

export function DashboardEditor({
  initialContent,
  initialSource,
  databaseConfigured,
  initialMessages,
  initialUserResumes,
  sessionEmail,
}: DashboardEditorProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabId>("profile");
  const [content, setContent] = useState<PortfolioContent>(initialContent);
  const [source, setSource] = useState<"firestore" | "default">(initialSource);
  const [messages] = useState<StoredContactMessage[]>(initialMessages);
  const [userResumes] = useState<StoredUserResume[]>(initialUserResumes);
  const [saving, setSaving] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  async function handleSignOut() {
    setSigningOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      router.push("/login");
      router.refresh();
    }
  }

  async function handleSave() {
    setSaving(true);
    setStatusMessage(null);
    try {
      const res = await fetch("/api/dashboard/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        content?: PortfolioContent;
        error?: string;
      };
      if (!res.ok || !data.content) {
        setStatusMessage({
          type: "error",
          text: data.error ?? "Failed to save changes.",
        });
        return;
      }
      setContent(data.content);
      setSource("firestore");
      setStatusMessage({
        type: "success",
        text: "Saved to Cloud Firestore and revalidated public pages.",
      });
    } catch {
      setStatusMessage({
        type: "error",
        text: "Network error while saving changes.",
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleReset() {
    setSaving(true);
    setStatusMessage(null);
    try {
      const res = await fetch("/api/dashboard/content", {
        method: "DELETE",
      });
      const data = (await res.json()) as {
        ok?: boolean;
        content?: PortfolioContent;
        error?: string;
      };
      if (!res.ok || !data.content) {
        setStatusMessage({
          type: "error",
          text: data.error ?? "Failed to reset content.",
        });
        return;
      }
      setContent(data.content);
      setSource("default");
      setStatusMessage({
        type: "success",
        text: "Reset to resume defaults (src/data/*).",
      });
    } catch {
      setStatusMessage({
        type: "error",
        text: "Network error while resetting content.",
      });
    } finally {
      setSaving(false);
    }
  }

  function addProject() {
    const idx = content.projects.length + 1;
    setContent({
      ...content,
      projects: [
        ...content.projects,
        {
          slug: `new-project-${idx}`,
          title: `New Project ${idx}`,
          shortTitle: `Project ${idx}`,
          date: "2026",
          category: "full-stack",
          stack: ["Next.js", "TypeScript"],
          githubUrl: "https://github.com/dharam0506",
          summary: "Describe your project architecture and outcomes.",
          highlights: ["Built end-to-end solution."],
          metrics: ["Production Ready"],
        },
      ],
    });
  }

  const inputClass =
    "mt-1 w-full rounded border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--ink-primary)]";
  const labelClass = "block font-mono text-xs text-[var(--ink-muted)]";

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
        <div className="flex flex-wrap items-center gap-2">
          <EditorialBadge variant={databaseConfigured ? "solid" : "outline"}>
            {databaseConfigured
              ? "Cloud Firestore Connected"
              : "Firebase Admin Missing"}
          </EditorialBadge>
          <EditorialBadge variant="recessed">
            Source: {source === "firestore" ? "Firestore" : "Resume Defaults"}
          </EditorialBadge>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleReset}
            disabled={saving || !databaseConfigured}
            className="rounded border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 font-mono text-xs text-[var(--ink-primary)] hover:bg-[var(--bg-recessed)] disabled:opacity-50"
          >
            Reset to Defaults
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving || !databaseConfigured}
            className="rounded bg-[var(--ink-primary)] px-4 py-1.5 font-mono text-xs font-medium text-[var(--ink-on-accent)] hover:opacity-90 disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
          <button
            type="button"
            onClick={handleSignOut}
            disabled={signingOut}
            title={`Signed in as ${sessionEmail}`}
            className="inline-flex items-center gap-1.5 rounded border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 font-mono text-xs text-[var(--ink-primary)] hover:bg-[var(--bg-recessed)] disabled:opacity-50"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            {signingOut ? "Signing Out..." : "Sign Out"}
          </button>
        </div>
      </div>

      {!databaseConfigured ? (
        <p className="rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-3 font-mono text-xs text-[var(--ink-secondary)]">
          Add your Firebase Admin credentials (<code>FIREBASE_PROJECT_ID</code>,{" "}
          <code>FIREBASE_CLIENT_EMAIL</code>,{" "}
          <code>FIREBASE_PRIVATE_KEY</code>) to <code>.env.local</code> or
          Vercel Environment Variables to enable saving edits and storing
          Contact Inbox messages.
        </p>
      ) : null}

      {statusMessage ? (
        <p
          role="status"
          className={`rounded border px-4 py-2.5 font-mono text-xs ${
            statusMessage.type === "error"
              ? "border-[var(--status-error)]/40 bg-[var(--bg-surface)] text-[var(--status-error)]"
              : "border-[var(--ink-primary)]/40 bg-[var(--bg-surface)] text-[var(--ink-primary)]"
          }`}
        >
          {statusMessage.text}
        </p>
      ) : null}

      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Dashboard sections"
        className="flex flex-wrap gap-2 border-b border-[var(--border-hairline)] pb-3"
      >
        {TABS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`rounded border px-3 py-1.5 font-mono text-xs transition-colors ${
                active
                  ? "border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--ink-on-accent)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
              }`}
            >
              {tab.label}
              {tab.id === "inbox" ? ` (${messages.length})` : ""}
            </button>
          );
        })}
      </div>

      {/* Tab 1: Profile */}
      {activeTab === "profile" ? (
        <section className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4">
          <h2 className="font-serif text-xl font-medium">Profile & Hero</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Full Name</label>
              <input
                type="text"
                value={content.profile.name}
                onChange={(e) =>
                  setContent({
                    ...content,
                    profile: { ...content.profile, name: e.target.value },
                  })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Role Title</label>
              <input
                type="text"
                value={content.profile.roleTitle}
                onChange={(e) =>
                  setContent({
                    ...content,
                    profile: { ...content.profile, roleTitle: e.target.value },
                  })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Location</label>
              <input
                type="text"
                value={content.profile.location}
                onChange={(e) =>
                  setContent({
                    ...content,
                    profile: { ...content.profile, location: e.target.value },
                  })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Email</label>
              <input
                type="email"
                value={content.profile.email}
                onChange={(e) =>
                  setContent({
                    ...content,
                    profile: { ...content.profile, email: e.target.value },
                  })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>GitHub URL</label>
              <input
                type="url"
                value={content.profile.links.github.href}
                onChange={(e) =>
                  setContent({
                    ...content,
                    profile: {
                      ...content.profile,
                      links: {
                        ...content.profile.links,
                        github: {
                          ...content.profile.links.github,
                          href: e.target.value,
                        },
                      },
                    },
                  })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>LinkedIn URL</label>
              <input
                type="url"
                value={content.profile.links.linkedin.href}
                onChange={(e) =>
                  setContent({
                    ...content,
                    profile: {
                      ...content.profile,
                      links: {
                        ...content.profile.links,
                        linkedin: {
                          ...content.profile.links.linkedin,
                          href: e.target.value,
                        },
                      },
                    },
                  })
                }
                className={inputClass}
              />
            </div>
          </div>
          <div>
            <label className={labelClass}>Hero Bio Summary</label>
            <textarea
              rows={3}
              value={content.profile.summary ?? ""}
              onChange={(e) =>
                setContent({
                  ...content,
                  profile: { ...content.profile, summary: e.target.value },
                })
              }
              className={inputClass}
            />
          </div>
        </section>
      ) : null}

      {/* Tab 2: Projects */}
      {activeTab === "projects" ? (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl font-medium">Projects</h2>
            <button
              type="button"
              onClick={addProject}
              className="rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs hover:bg-[var(--bg-recessed)]"
            >
              + Add Project
            </button>
          </div>

          {content.projects.map((proj, index) => (
            <div
              key={`${proj.slug}-${index}`}
              className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-[var(--ink-muted)]">
                  Project #{index + 1} ({proj.slug})
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setContent({
                      ...content,
                      projects: content.projects.filter((_, i) => i !== index),
                    })
                  }
                  className="font-mono text-xs text-[var(--status-error)] hover:underline"
                >
                  Remove
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className={labelClass}>Title</label>
                  <input
                    type="text"
                    value={proj.title}
                    onChange={(e) => {
                      const next = [...content.projects];
                      next[index] = { ...proj, title: e.target.value };
                      setContent({ ...content, projects: next });
                    }}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Date</label>
                  <input
                    type="text"
                    value={proj.date}
                    onChange={(e) => {
                      const next = [...content.projects];
                      next[index] = { ...proj, date: e.target.value };
                      setContent({ ...content, projects: next });
                    }}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label className={labelClass}>Slug</label>
                  <input
                    type="text"
                    value={proj.slug}
                    onChange={(e) => {
                      const next = [...content.projects];
                      next[index] = { ...proj, slug: e.target.value };
                      setContent({ ...content, projects: next });
                    }}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Category</label>
                  <select
                    value={proj.category}
                    onChange={(e) => {
                      const next = [...content.projects];
                      next[index] = {
                        ...proj,
                        category: e.target.value as PortfolioContent["projects"][number]["category"],
                      };
                      setContent({ ...content, projects: next });
                    }}
                    className={inputClass}
                  >
                    <option value="ai-agents">AI &amp; Agents</option>
                    <option value="full-stack">Full-Stack</option>
                    <option value="deep-learning">Deep Learning</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>GitHub URL</label>
                  <input
                    type="url"
                    value={proj.githubUrl}
                    onChange={(e) => {
                      const next = [...content.projects];
                      next[index] = { ...proj, githubUrl: e.target.value };
                      setContent({ ...content, projects: next });
                    }}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Summary</label>
                <textarea
                  rows={2}
                  value={proj.summary}
                  onChange={(e) => {
                    const next = [...content.projects];
                    next[index] = { ...proj, summary: e.target.value };
                    setContent({ ...content, projects: next });
                  }}
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Stack (comma-separated)</label>
                  <input
                    type="text"
                    value={proj.stack.join(", ")}
                    onChange={(e) => {
                      const next = [...content.projects];
                      next[index] = {
                        ...proj,
                        stack: e.target.value
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      };
                      setContent({ ...content, projects: next });
                    }}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Metrics (comma-separated)</label>
                  <input
                    type="text"
                    value={proj.metrics.join(", ")}
                    onChange={(e) => {
                      const next = [...content.projects];
                      next[index] = {
                        ...proj,
                        metrics: e.target.value
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      };
                      setContent({ ...content, projects: next });
                    }}
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          ))}
        </section>
      ) : null}

      {/* Tab 3: Experience & Skills */}
      {activeTab === "experience" ? (
        <section className="space-y-6">
          <div className="space-y-4">
            <h2 className="font-serif text-xl font-medium">Experience</h2>
            {content.experienceEntries.map((exp, index) => (
              <div
                key={exp.id}
                className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3"
              >
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div>
                    <label className={labelClass}>Role</label>
                    <input
                      type="text"
                      value={exp.role}
                      onChange={(e) => {
                        const next = [...content.experienceEntries];
                        next[index] = { ...exp, role: e.target.value };
                        setContent({ ...content, experienceEntries: next });
                      }}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Company</label>
                    <input
                      type="text"
                      value={exp.company}
                      onChange={(e) => {
                        const next = [...content.experienceEntries];
                        next[index] = { ...exp, company: e.target.value };
                        setContent({ ...content, experienceEntries: next });
                      }}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Dates</label>
                    <input
                      type="text"
                      value={exp.dates}
                      onChange={(e) => {
                        const next = [...content.experienceEntries];
                        next[index] = { ...exp, dates: e.target.value };
                        setContent({ ...content, experienceEntries: next });
                      }}
                      className={inputClass}
                    />
                  </div>
                </div>
                <div>
                  <label className={labelClass}>
                    Highlights (one per line)
                  </label>
                  <textarea
                    rows={4}
                    value={exp.highlights.join("\n")}
                    onChange={(e) => {
                      const next = [...content.experienceEntries];
                      next[index] = {
                        ...exp,
                        highlights: e.target.value
                          .split("\n")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      };
                      setContent({ ...content, experienceEntries: next });
                    }}
                    className={inputClass}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-xl font-medium">Technical Skills</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {content.skillCategories.map((cat, index) => (
                <div
                  key={cat.id}
                  className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 space-y-2"
                >
                  <label className={labelClass}>{cat.category}</label>
                  <input
                    type="text"
                    value={cat.items.join(", ")}
                    onChange={(e) => {
                      const next = [...content.skillCategories];
                      next[index] = {
                        ...cat,
                        items: e.target.value
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      };
                      setContent({ ...content, skillCategories: next });
                    }}
                    className={inputClass}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Tab 4: Research, Certs & Education */}
      {activeTab === "credentials" ? (
        <section className="space-y-6">
          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3">
            <h2 className="font-serif text-xl font-medium">
              Research Publication
            </h2>
            <div>
              <label className={labelClass}>Title</label>
              <input
                type="text"
                value={content.researchPublication.title}
                onChange={(e) =>
                  setContent({
                    ...content,
                    researchPublication: {
                      ...content.researchPublication,
                      title: e.target.value,
                    },
                  })
                }
                className={inputClass}
              />
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Paper URL</label>
                <input
                  type="url"
                  value={content.researchPublication.url}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      researchPublication: {
                        ...content.researchPublication,
                        url: e.target.value,
                      },
                    })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Paper ID</label>
                <input
                  type="text"
                  value={content.researchPublication.confirmationId}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      researchPublication: {
                        ...content.researchPublication,
                        confirmationId: e.target.value,
                      },
                    })
                  }
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3">
            <h2 className="font-serif text-xl font-medium">Education</h2>
            {content.educationEntries.map((edu, index) => (
              <div
                key={edu.id}
                className="grid grid-cols-1 gap-3 border-t border-[var(--border-hairline)] pt-3 first:border-t-0 first:pt-0 sm:grid-cols-3"
              >
                <div>
                  <label className={labelClass}>Degree</label>
                  <input
                    type="text"
                    value={edu.degree}
                    onChange={(e) => {
                      const next = [...content.educationEntries];
                      next[index] = { ...edu, degree: e.target.value };
                      setContent({ ...content, educationEntries: next });
                    }}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Institution</label>
                  <input
                    type="text"
                    value={edu.institution}
                    onChange={(e) => {
                      const next = [...content.educationEntries];
                      next[index] = { ...edu, institution: e.target.value };
                      setContent({ ...content, educationEntries: next });
                    }}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Dates</label>
                  <input
                    type="text"
                    value={edu.dates}
                    onChange={(e) => {
                      const next = [...content.educationEntries];
                      next[index] = { ...edu, dates: e.target.value };
                      setContent({ ...content, educationEntries: next });
                    }}
                    className={inputClass}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* Tab 5: Contact Inbox */}
      {activeTab === "inbox" ? (
        <section className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
          <h2 className="font-serif text-xl font-medium">Contact Inbox</h2>
          {messages.length === 0 ? (
            <p className="mt-3 text-sm text-[var(--ink-secondary)]">
              No messages stored yet. Submissions from your public Contact Form
              appear here once Firebase Cloud Firestore is connected.
            </p>
          ) : (
            <div className="mt-4 divide-y divide-[var(--border-hairline)]">
              {messages.map((msg) => (
                <article key={msg.id} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-medium text-[var(--ink-primary)]">
                      {msg.subject}
                    </h3>
                    <span className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                      {msg.createdAt}
                    </span>
                  </div>
                  <p className="mt-0.5 font-mono text-xs text-[var(--ink-secondary)]">
                    From: {msg.name} ({msg.email})
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-primary)]">
                    {msg.message}
                  </p>
                </article>
              ))}
            </div>
          )}
        </section>
      ) : null}

      {/* Tab 6: AI Resumes Built */}
      {activeTab === "resumes" ? (
        <section className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-serif text-xl font-medium">
              AI Resumes Built ({userResumes.length})
            </h2>
            <span className="font-mono text-xs text-[var(--ink-muted)]">
              Stored in Cloud Firestore (`user_resumes`)
            </span>
          </div>
          {userResumes.length === 0 ? (
            <p className="mt-3 text-sm text-[var(--ink-secondary)]">
              No AI resumes generated yet. When visitors build or upgrade a
              resume on <code>/resume-builder</code>, their profile, target
              role, and ATS score appear here.
            </p>
          ) : (
            <div className="mt-4 divide-y divide-[var(--border-hairline)]">
              {userResumes.map((entry) => (
                <article
                  key={entry.id}
                  className="py-4 first:pt-0 last:pb-0"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-medium text-[var(--ink-primary)]">
                      {entry.userName || "Visitor"} —{" "}
                      <span className="font-normal text-[var(--ink-secondary)]">
                        {entry.targetRole || "General Resume"}
                      </span>
                    </h3>
                    <div className="flex items-center gap-2 font-mono text-xs">
                      <span className="rounded bg-[var(--bg-recessed)] px-2 py-0.5 text-[var(--ink-primary)]">
                        ATS {entry.readinessScore}/100
                      </span>
                      <span className="text-[var(--ink-muted)] tabular-nums">
                        {entry.updatedAt}
                      </span>
                    </div>
                  </div>
                  <p className="mt-1 font-mono text-xs text-[var(--ink-secondary)]">
                    {entry.userEmail} · Mode: {entry.mode}
                  </p>
                </article>
              ))}
            </div>
          )}
        </section>
      ) : null}
    </div>
  );
}
