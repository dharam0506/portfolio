import { z } from "zod";

const optionalText = z
  .string()
  .trim()
  .nullish()
  .transform((v) => v ?? "");

const optionalTextArray = z
  .array(z.string().trim())
  .nullish()
  .transform((arr) => (arr ?? []).filter(Boolean));

export const atsProfileLinkSchema = z.object({
  label: optionalText,
  handle: optionalText,
  href: optionalText,
});

export const atsResumeSchema = z.object({
  profile: z.object({
    name: optionalText.transform((v) => v || "Your Name"),
    roleTitle: optionalText,
    location: optionalText,
    email: optionalText,
    phone: optionalText,
    phoneHref: optionalText,
    summary: z
      .string()
      .trim()
      .nullish()
      .transform((v) => v ?? undefined),
    links: z
      .object({
        linkedin: atsProfileLinkSchema.nullish(),
        github: atsProfileLinkSchema.nullish(),
        website: atsProfileLinkSchema.nullish(),
      })
      .nullish()
      .transform((v) => v ?? {}),
  }),
  skillCategories: z
    .array(
      z.object({
        id: optionalText.transform((v) => v || "cat"),
        category: optionalText.transform((v) => v || "Skills"),
        items: optionalTextArray,
      })
    )
    .nullish()
    .transform((v) => (v ?? []).filter((c) => c.items.length > 0)),
  educationEntries: z
    .array(
      z.object({
        id: optionalText.transform((v) => v || "edu"),
        degree: optionalText,
        institution: optionalText,
        dates: optionalText,
        location: optionalText,
        grade: z
          .string()
          .trim()
          .nullish()
          .transform((v) => v ?? undefined),
      })
    )
    .nullish()
    .transform((v) => (v ?? []).filter((e) => e.institution || e.degree)),
  researchPublication: z
    .object({
      title: optionalText,
      venue: optionalText,
      confirmationId: optionalText,
      url: optionalText,
    })
    .nullish()
    .transform((v) => (v && v.title ? v : null)),
  certifications: z
    .array(
      z.object({
        id: optionalText.transform((v) => v || "cert"),
        title: optionalText,
        topics: optionalTextArray,
        url: optionalText,
      })
    )
    .nullish()
    .transform((v) => (v ?? []).filter((c) => Boolean(c.title))),
  experienceEntries: z
    .array(
      z.object({
        id: optionalText.transform((v) => v || "exp"),
        role: optionalText,
        company: optionalText,
        dates: optionalText,
        mode: optionalText,
        highlights: optionalTextArray,
      })
    )
    .nullish()
    .transform((v) => (v ?? []).filter((e) => e.role || e.company)),
  projects: z
    .array(
      z.object({
        slug: optionalText.transform((v) => v || "proj"),
        title: optionalText,
        date: optionalText,
        stack: optionalTextArray,
        highlights: optionalTextArray,
      })
    )
    .nullish()
    .transform((v) => (v ?? []).filter((p) => Boolean(p.title))),
});

export type AtsResumeData = z.infer<typeof atsResumeSchema>;

export const atsReportSchema = z.object({
  readinessScore: z.number().min(0).max(100).transform((n) => Math.round(n)),
  matchedKeywords: optionalTextArray,
  missingKeywords: optionalTextArray,
  improvements: optionalTextArray,
});

export type AtsReport = z.infer<typeof atsReportSchema>;

export const chatMessageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string().trim().min(1).max(2500),
});

export const resumeBuilderRequestSchema = z.object({
  mode: z.enum(["chat", "generate", "import"]),
  messages: z.array(chatMessageSchema).max(24).default([]),
  targetRole: z.string().trim().max(120).optional().default(""),
  jobDescription: z.string().trim().max(6000).optional().default(""),
  existingResumeText: z.string().trim().max(15000).optional().default(""),
  currentDraft: atsResumeSchema.optional().nullable(),
});

export type ResumeBuilderRequest = z.infer<typeof resumeBuilderRequestSchema>;

export const resumeAgentTurnSchema = z.object({
  reply: z.string().trim().min(1),
  stage: z
    .number()
    .min(1)
    .max(7)
    .nullish()
    .transform((n) => (n ? Math.round(n) : 1)),
  stageLabel: optionalText.transform((v) => v || "Target Role"),
  isComplete: z.boolean().nullish().transform((v) => Boolean(v)),
  resume: atsResumeSchema,
  atsReport: atsReportSchema,
});

export type ResumeAgentTurn = z.infer<typeof resumeAgentTurnSchema>;
