"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  FileText,
  Printer,
  RotateCcw,
  Send,
  Sparkles,
  Upload,
} from "lucide-react";
import type { AtsReport, AtsResumeData } from "@/lib/ai/schema";
import { downloadAtsResumePdf } from "@/lib/ai/export-pdf";
import { ResumeDocument } from "@/components/resume/ResumeDocument";
import { SignOutButton } from "@/components/auth/SignOutButton";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface ResumeBuilderStudioProps {
  userEmail: string;
  userName?: string;
  aiConfigured: boolean;
  initialDraft?: AtsResumeData | null;
  initialAtsReport?: AtsReport | null;
  initialTargetRole?: string;
}

type BuilderTab = "interview" | "import";

export function ResumeBuilderStudio({
  userEmail,
  userName,
  aiConfigured,
  initialDraft = null,
  initialAtsReport = null,
  initialTargetRole = "",
}: ResumeBuilderStudioProps) {
  const [activeTab, setActiveTab] = useState<BuilderTab>("interview");
  const [targetRole, setTargetRole] = useState(initialTargetRole);
  const [jobDescription, setJobDescription] = useState("");
  const [showJdPanel, setShowJdPanel] = useState(false);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hi! I'm your AI ATS Resume Architect. Tell me what role you're targeting (and optionally paste a Job Description above), or share your name, links, and rough experience/projects — I'll guide you step-by-step and build an ATS-ready resume.",
    },
  ]);
  const [inputText, setInputText] = useState("");
  const [existingResumeText, setExistingResumeText] = useState("");
  const [uploadingFile, setUploadingFile] = useState(false);

  const [stage, setStage] = useState(1);
  const [stageLabel, setStageLabel] = useState("Target Role");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [draft, setDraft] = useState<AtsResumeData>(
    initialDraft ?? {
      profile: {
        name: userName || "Your Name",
        roleTitle: "",
        location: "",
        email: userEmail,
        phone: "",
        phoneHref: "",
        summary: "",
        links: {},
      },
      skillCategories: [],
      educationEntries: [],
      researchPublication: null,
      certifications: [],
      experienceEntries: [],
      projects: [],
    }
  );

  const [atsReport, setAtsReport] = useState<AtsReport | null>(initialAtsReport);

  async function callBuilderApi(
    mode: "chat" | "generate" | "import",
    nextMessages: ChatMessage[],
    overrideExistingText?: string
  ) {
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/ai/resume-builder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          messages: nextMessages,
          targetRole,
          jobDescription,
          existingResumeText: overrideExistingText ?? existingResumeText,
          currentDraft: draft,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        reply?: string;
        stage?: number;
        stageLabel?: string;
        resume?: AtsResumeData;
        atsReport?: AtsReport;
        error?: string;
      };

      if (!res.ok || !data.ok || !data.resume) {
        setError(data.error ?? "AI request failed. Please try again.");
        return;
      }

      setDraft(data.resume);
      if (data.atsReport) setAtsReport(data.atsReport);
      if (typeof data.stage === "number") setStage(data.stage);
      if (data.stageLabel) setStageLabel(data.stageLabel);

      if (data.reply) {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: data.reply! },
        ]);
      }
      if (mode === "import") {
        setActiveTab("interview");
      }
    } catch {
      setError("Network error while contacting AI resume builder.");
    } finally {
      setLoading(false);
    }
  }

  async function handleSendChat(customMessage?: string) {
    const text = (customMessage ?? inputText).trim();
    if (!text || loading) return;

    const updated: ChatMessage[] = [...messages, { role: "user", content: text }];
    setMessages(updated);
    if (!customMessage) setInputText("");

    await callBuilderApi("chat", updated);
  }

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    setUploadingFile(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/ai/resume-builder/parse", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json()) as {
        ok?: boolean;
        text?: string;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.text) {
        setError(data.error ?? "Could not parse uploaded resume file.");
        return;
      }
      setExistingResumeText(data.text);
    } catch {
      setError("Upload failed. Please paste your resume text directly.");
    } finally {
      setUploadingFile(false);
      e.target.value = "";
    }
  }

  async function handleImportOptimize() {
    if (!existingResumeText.trim() || loading) return;
    const note: ChatMessage = {
      role: "user",
      content: "Please parse and optimize my uploaded/pasted resume for ATS.",
    };
    const updated = [...messages, note];
    setMessages(updated);
    await callBuilderApi("import", updated, existingResumeText);
  }

  const hasUserInput = messages.some((m) => m.role === "user");

  function handleStartFresh() {
    setTargetRole("");
    setJobDescription("");
    setExistingResumeText("");
    setInputText("");
    setStage(1);
    setStageLabel("Target Role");
    setError(null);
    setAtsReport(null);
    setMessages([
      {
        role: "assistant",
        content:
          "Started a fresh resume! Tell me what role you're targeting (and optionally paste a Job Description above), or share your name, links, and rough experience/projects.",
      },
    ]);
    setDraft({
      profile: {
        name: userName || "Your Name",
        roleTitle: "",
        location: "",
        email: userEmail,
        phone: "",
        phoneHref: "",
        summary: "",
        links: {},
      },
      skillCategories: [],
      educationEntries: [],
      researchPublication: null,
      certifications: [],
      experienceEntries: [],
      projects: [],
    });
  }

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] px-4 py-6 text-[var(--ink-primary)] sm:px-8 print:bg-white print:p-0 print:text-black">
      {/* Top Action Bar */}
      <header className="mx-auto mb-6 flex max-w-7xl flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4 print:hidden">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-muted)] underline-offset-4 hover:text-[var(--ink-primary)] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Portfolio
          </Link>
          <span className="text-[var(--border-strong)]">/</span>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--ink-primary)]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            AI ATS Resume Builder
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleStartFresh}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1.5 font-mono text-xs text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] disabled:opacity-50"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Start Fresh
          </button>

          <button
            type="button"
            onClick={() => setShowJdPanel((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-recessed)]"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            {showJdPanel ? "Hide Target JD" : "Target Role / JD"}
          </button>

          <button
            type="button"
            onClick={() => downloadAtsResumePdf(draft)}
            className="inline-flex items-center gap-1.5 rounded bg-[var(--ink-primary)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--ink-on-accent)] transition-opacity hover:opacity-90"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Download ATS PDF
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-recessed)]"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            Print
          </button>

          <SignOutButton redirectTo="/" />
        </div>
      </header>

      {!aiConfigured ? (
        <div className="mx-auto mb-6 max-w-7xl rounded-lg border border-[var(--status-error)]/40 bg-[var(--bg-surface)] p-4 font-mono text-xs text-[var(--status-error)] print:hidden">
          AI provider key is not configured (`OPENAI_API_KEY` or `GEMINI_API_KEY`). Add one in `.env.local` or Vercel Environment Variables.
        </div>
      ) : null}

      {/* Optional Target Role + Job Description Drawer */}
      {showJdPanel ? (
        <section className="mx-auto mb-6 max-w-7xl rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 print:hidden">
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                Target Job Title
              </label>
              <input
                type="text"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                placeholder="e.g. AI / ML Engineer, Full-Stack Developer"
                className="mt-1.5 w-full rounded border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--ink-primary)] focus:outline-none"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                Target Job Description (Optional — Used for ATS Keyword Matching)
              </label>
              <textarea
                rows={3}
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste a job description here so our RAG pipeline matches the key skills and keywords..."
                className="mt-1.5 w-full rounded border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--ink-primary)] focus:outline-none"
              />
            </div>
          </div>
        </section>
      ) : null}

      {/* Split Screen Studio */}
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-12 print:block">
        {/* Left Column: AI Interview & Import */}
        <section className="flex flex-col rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] lg:col-span-5 print:hidden">
          <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-4 py-3">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setActiveTab("interview")}
                className={`rounded px-2.5 py-1 font-mono text-xs transition-colors ${
                  activeTab === "interview"
                    ? "bg-[var(--ink-primary)] text-[var(--ink-on-accent)]"
                    : "text-[var(--ink-secondary)] hover:bg-[var(--bg-recessed)]"
                }`}
              >
                Build from Scratch
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("import")}
                className={`rounded px-2.5 py-1 font-mono text-xs transition-colors ${
                  activeTab === "import"
                    ? "bg-[var(--ink-primary)] text-[var(--ink-on-accent)]"
                    : "text-[var(--ink-secondary)] hover:bg-[var(--bg-recessed)]"
                }`}
              >
                Upgrade Existing Resume
              </button>
            </div>
            <span className="font-mono text-[11px] text-[var(--ink-muted)]">
              Step {stage}/7 · {stageLabel}
            </span>
          </div>

          {error ? (
            <p
              role="alert"
              className="mx-4 mt-3 rounded border border-[var(--status-error)]/40 bg-[var(--bg-canvas)] px-3 py-2 font-mono text-xs text-[var(--status-error)]"
            >
              {error}
            </p>
          ) : null}

          {activeTab === "interview" ? (
            <>
              <div className="flex-1 space-y-3 overflow-y-auto p-4 lg:max-h-[600px]">
                {messages.map((msg, i) => (
                  <div
                    key={i}
                    className={`rounded-lg px-3.5 py-2.5 text-xs leading-relaxed ${
                      msg.role === "assistant"
                        ? "border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                        : "ml-6 bg-[var(--ink-primary)] text-[var(--ink-on-accent)]"
                    }`}
                  >
                    <p className="mb-1 font-mono text-[10px] uppercase tracking-wider opacity-70">
                      {msg.role === "assistant" ? "ATS Architect" : "You"}
                    </p>
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                  </div>
                ))}
                {loading ? (
                  <p className="font-mono text-xs text-[var(--ink-muted)]">
                    Thinking and updating your ATS resume...
                  </p>
                ) : null}
              </div>

              <div className="border-t border-[var(--border-hairline)] p-3">
                <div className="mb-2 flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    disabled={loading || !hasUserInput}
                    onClick={() => handleSendChat("Skip this section and move to the next one.")}
                    className="rounded border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] disabled:opacity-50"
                  >
                    Skip section
                  </button>
                  <button
                    type="button"
                    disabled={loading || !hasUserInput}
                    onClick={() => callBuilderApi("generate", messages)}
                    className="rounded border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-recessed)] disabled:opacity-50"
                  >
                    Finalize &amp; Polish Resume
                  </button>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    void handleSendChat();
                  }}
                  className="flex gap-2"
                >
                  <textarea
                    rows={2}
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        void handleSendChat();
                      }
                    }}
                    placeholder="Type your details or rough notes (Shift+Enter for new line)..."
                    className="flex-1 resize-none rounded border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--ink-primary)] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={loading || !inputText.trim()}
                    className="inline-flex items-center justify-center rounded bg-[var(--ink-primary)] px-3.5 text-[var(--ink-on-accent)] transition-opacity hover:opacity-90 disabled:opacity-50"
                    aria-label="Send message"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </button>
                </form>
              </div>
            </>
          ) : (
            <div className="space-y-4 p-4">
              <div className="rounded border border-dashed border-[var(--border-strong)] bg-[var(--bg-canvas)] p-4 text-center">
                <label className="inline-flex cursor-pointer items-center gap-2 rounded bg-[var(--ink-primary)] px-3.5 py-2 font-mono text-xs font-medium text-[var(--ink-on-accent)] hover:opacity-90">
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  {uploadingFile ? "Reading file..." : "Upload .PDF or .TXT Resume"}
                  <input
                    type="file"
                    accept=".pdf,.txt,application/pdf,text/plain"
                    onChange={handleFileUpload}
                    disabled={uploadingFile}
                    className="hidden"
                  />
                </label>
                <p className="mt-2 font-mono text-[11px] text-[var(--ink-muted)]">
                  Max 2 MB · Or paste your existing resume text below
                </p>
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                  Existing Resume Text
                </label>
                <textarea
                  rows={12}
                  value={existingResumeText}
                  onChange={(e) => setExistingResumeText(e.target.value)}
                  placeholder="Paste your current resume content here..."
                  className="mt-1.5 w-full rounded border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-3 text-xs text-[var(--ink-primary)] focus:outline-none"
                />
              </div>

              <button
                type="button"
                disabled={loading || !existingResumeText.trim()}
                onClick={handleImportOptimize}
                className="flex w-full items-center justify-center gap-2 rounded bg-[var(--ink-primary)] px-4 py-2.5 font-mono text-xs font-medium text-[var(--ink-on-accent)] transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {loading ? "Optimizing for ATS..." : "Convert & Optimize for ATS"}
              </button>
            </div>
          )}
        </section>

        {/* Right Column: ATS Readiness + Live Resume Preview */}
        <section className="space-y-4 lg:col-span-7">
          {atsReport ? (
            <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 print:hidden">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2
                    className="h-4 w-4 text-[var(--ink-primary)]"
                    aria-hidden="true"
                  />
                  <h2 className="font-mono text-xs font-medium uppercase tracking-wider">
                    ATS Readiness Score
                  </h2>
                </div>
                <span className="rounded bg-[var(--ink-primary)] px-2.5 py-0.5 font-mono text-xs font-medium text-[var(--ink-on-accent)]">
                  {atsReport.readinessScore}/100
                </span>
              </div>

              {atsReport.matchedKeywords.length > 0 ? (
                <p className="mt-2.5 font-mono text-[11px] text-[var(--ink-secondary)]">
                  <strong>Matched Keywords:</strong>{" "}
                  {atsReport.matchedKeywords.join(", ")}
                </p>
              ) : null}
              {atsReport.missingKeywords.length > 0 ? (
                <p className="mt-1 font-mono text-[11px] text-[var(--ink-muted)]">
                  <strong>Consider Adding (if truthful):</strong>{" "}
                  {atsReport.missingKeywords.join(", ")}
                </p>
              ) : null}
              {atsReport.improvements.length > 0 ? (
                <ul className="mt-2 list-disc space-y-0.5 pl-4 text-xs text-[var(--ink-secondary)]">
                  {atsReport.improvements.map((tip, i) => (
                    <li key={i}>{tip}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          ) : null}

          <ResumeDocument
            data={draft}
            emptyHint="Start chatting on the left (or switch to 'Upgrade Existing Resume') — your ATS resume preview will build live here."
          />
        </section>
      </div>
    </div>
  );
}
