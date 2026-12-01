import { z } from "zod";

const profileLinkSchema = z.object({
  label: z.string().trim().min(1),
  handle: z.string().trim().min(1),
  href: z.string().trim().url(),
});

export const portfolioContentSchema = z.object({
  profile: z.object({
    name: z.string().trim().min(2),
    roleTitle: z.string().trim().min(2),
    location: z.string().trim().min(2),
    email: z.string().trim().email(),
    phone: z.string().trim().min(5),
    phoneHref: z.string().trim().min(5),
    summary: z.string().trim().optional(),
    links: z.object({
      linkedin: profileLinkSchema,
      github: profileLinkSchema,
    }),
  }),
  skillCategories: z.array(
    z.object({
      id: z.string().trim().min(1),
      category: z.string().trim().min(1),
      items: z.array(z.string().trim().min(1)),
    })
  ),
  educationEntries: z.array(
    z.object({
      id: z.string().trim().min(1),
      degree: z.string().trim().min(1),
      institution: z.string().trim().min(1),
      dates: z.string().trim().min(1),
      location: z.string().trim().min(1),
      grade: z.string().trim().optional(),
    })
  ),
  researchPublication: z.object({
    title: z.string().trim().min(1),
    venue: z.string().trim().min(1),
    confirmationId: z.string().trim().min(1),
    url: z.string().trim().url(),
    relatedProjectSlug: z.string().trim().optional(),
    summary: z.string().trim().optional(),
  }),
  certifications: z.array(
    z.object({
      id: z.string().trim().min(1),
      title: z.string().trim().min(1),
      topics: z.array(z.string().trim().min(1)),
      url: z.string().trim().url(),
      issuer: z.string().trim().optional(),
      issuedDate: z.string().trim().optional(),
    })
  ),
  experienceEntries: z.array(
    z.object({
      id: z.string().trim().min(1),
      role: z.string().trim().min(1),
      company: z.string().trim().min(1),
      dates: z.string().trim().min(1),
      mode: z.string().trim().min(1),
      proofUrl: z.string().trim().url(),
      proofLabel: z.string().trim().min(1),
      highlights: z.array(z.string().trim().min(1)),
    })
  ),
  projects: z.array(
    z.object({
      slug: z
        .string()
        .trim()
        .min(1)
        .regex(/^[a-z0-9-]+$/, "Slug must use lowercase letters, numbers, or hyphens."),
      title: z.string().trim().min(1),
      shortTitle: z.string().trim().min(1),
      date: z.string().trim().min(1),
      category: z.enum(["ai-agents", "full-stack", "deep-learning"]),
      stack: z.array(z.string().trim().min(1)),
      githubUrl: z.string().trim().url(),
      liveUrl: z.string().trim().url().optional().or(z.literal("")),
      paperUrl: z.string().trim().url().optional().or(z.literal("")),
      summary: z.string().trim().min(1),
      highlights: z.array(z.string().trim().min(1)),
      metrics: z.array(z.string().trim().min(1)),
    })
  ),
});

export type PortfolioContent = z.infer<typeof portfolioContentSchema>;
