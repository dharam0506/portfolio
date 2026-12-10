import { z } from "zod";

export const atsProfileLinkSchema = z.object({
  label: z.string().trim().min(1),
  handle: z.string().trim().min(1),
  href: z.string().trim().min(1),
});

export const atsResumeSchema = z.object({
  profile: z.object({
    name: z.string().trim().min(1),
    roleTitle: z.string().trim().optional().default(""),
    location: z.string().trim().optional().default(""),
    email: z.string().trim().optional().default(""),
    phone: z.string().trim().optional().default(""),
    phoneHref: z.string().trim().optional().default(""),
    summary: z.string().trim().optional(),
    links: z
      .object({
        linkedin: atsProfileLinkSchema.optional(),
        github: atsProfileLinkSchema.optional(),
        website: atsProfileLinkSchema.optional(),
      })
      .optional()
      .default({}),
  }),
  skillCategories: z
    .array(
      z.object({
        id: z.string().trim().min(1),
        category: z.string().trim().min(1),
        items: z.array(z.string().trim().min(1)),
      })
    )
    .default([]),
  educationEntries: z
    .array(
      z.object({
        id: z.string().trim().min(1),
        degree: z.string().trim().min(1),
        institution: z.string().trim().min(1),
        dates: z.string().trim().optional().default(""),
        location: z.string().trim().optional().default(""),
        grade: z.string().trim().optional(),
      })
    )
    .default([]),
  researchPublication: z
    .object({
      title: z.string().trim().min(1),
      venue: z.string().trim().optional().default(""),
      confirmationId: z.string().trim().optional().default(""),
      url: z.string().trim().optional().default(""),
    })
    .optional()
    .nullable(),
  certifications: z
    .array(
      z.object({
        id: z.string().trim().min(1),
        title: z.string().trim().min(1),
        topics: z.array(z.string().trim().min(1)).default([]),
        url: z.string().trim().optional().default(""),
      })
    )
    .default([]),
  experienceEntries: z
    .array(
      z.object({
        id: z.string().trim().min(1),
        role: z.string().trim().min(1),
        company: z.string().trim().min(1),
        dates: z.string().trim().optional().default(""),
        mode: z.string().trim().optional().default(""),
        highlights: z.array(z.string().trim().min(1)).default([]),
      })
    )
    .default([]),
  projects: z
    .array(
      z.object({
        slug: z.string().trim().min(1),
        title: z.string().trim().min(1),
        date: z.string().trim().optional().default(""),
        stack: z.array(z.string().trim().min(1)).default([]),
        highlights: z.array(z.string().trim().min(1)).default([]),
      })
    )
    .default([]),
});

export type AtsResumeData = z.infer<typeof atsResumeSchema>;

export const atsReportSchema = z.object({
  readinessScore: z.number().int().min(0).max(100),
  matchedKeywords: z.array(z.string().trim()).default([]),
  missingKeywords: z.array(z.string().trim()).default([]),
  improvements: z.array(z.string().trim()).default([]),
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
  stage: z.number().int().min(1).max(7).default(1),
  stageLabel: z.string().trim().min(1).default("Target Role"),
  isComplete: z.boolean().default(false),
  resume: atsResumeSchema,
  atsReport: atsReportSchema,
});

export type ResumeAgentTurn = z.infer<typeof resumeAgentTurnSchema>;
