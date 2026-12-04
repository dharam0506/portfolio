import {
  certifications,
  educationEntries,
  experienceEntries,
  profile,
  projects,
  researchPublication,
  skillCategories,
} from "@/data";

export interface PortfolioInventorySnapshot {
  projectsCount: number;
  projectsWithGithub: number;
  experienceCount: number;
  experienceWithProof: number;
  educationCount: number;
  certificationsCount: number;
  certificationsWithUrl: number;
  skillCategoriesCount: number;
  totalSkillsCount: number;
  researchConfirmationId: string;
  researchUrlPresent: boolean;
}

export interface DeploymentReadinessSnapshot {
  envFlags: {
    label: string;
    configured: boolean;
    required: boolean;
  }[];
  vercelEnv: string;
  commitSha: string;
}

export interface ContactEndpointSnapshot {
  resendConfigured: boolean;
  rateLimiterBackend: "upstash-redis" | "in-memory";
  recipientConfigured: boolean;
}

export function getPortfolioInventorySnapshot(): PortfolioInventorySnapshot {
  return {
    projectsCount: projects.length,
    projectsWithGithub: projects.filter((p) => Boolean(p.githubUrl)).length,
    experienceCount: experienceEntries.length,
    experienceWithProof: experienceEntries.filter((e) => Boolean(e.proofUrl))
      .length,
    educationCount: educationEntries.length,
    certificationsCount: certifications.length,
    certificationsWithUrl: certifications.filter((c) => Boolean(c.url)).length,
    skillCategoriesCount: skillCategories.length,
    totalSkillsCount: skillCategories.reduce(
      (sum, cat) => sum + cat.items.length,
      0
    ),
    researchConfirmationId: researchPublication.confirmationId,
    researchUrlPresent: Boolean(researchPublication.url),
  };
}

export function getDeploymentReadinessSnapshot(): DeploymentReadinessSnapshot {
  return {
    envFlags: [
      {
        label: "NEXT_PUBLIC_FIREBASE_API_KEY",
        configured: Boolean(process.env.NEXT_PUBLIC_FIREBASE_API_KEY?.trim()),
        required: true,
      },
      {
        label: "NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN",
        configured: Boolean(process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN?.trim()),
        required: true,
      },
      {
        label: "NEXT_PUBLIC_FIREBASE_PROJECT_ID",
        configured: Boolean(process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID?.trim()),
        required: true,
      },
      {
        label: "FIREBASE_PROJECT_ID (Admin)",
        configured: Boolean(process.env.FIREBASE_PROJECT_ID?.trim()),
        required: true,
      },
      {
        label: "FIREBASE_CLIENT_EMAIL (Admin)",
        configured: Boolean(process.env.FIREBASE_CLIENT_EMAIL?.trim()),
        required: true,
      },
      {
        label: "FIREBASE_PRIVATE_KEY (Admin)",
        configured: Boolean(process.env.FIREBASE_PRIVATE_KEY?.trim()),
        required: true,
      },
      {
        label: "PORTFOLIO_ADMIN_EMAIL",
        configured: Boolean(process.env.PORTFOLIO_ADMIN_EMAIL?.trim()),
        required: true,
      },
      {
        label: "AUTH_SESSION_SECRET (≥32 chars)",
        configured: (process.env.AUTH_SESSION_SECRET?.length ?? 0) >= 32,
        required: true,
      },
      {
        label: "NEXT_PUBLIC_SITE_URL",
        configured: Boolean(process.env.NEXT_PUBLIC_SITE_URL?.trim()),
        required: false,
      },
    ],
    vercelEnv: process.env.VERCEL_ENV || "local",
    commitSha: process.env.VERCEL_GIT_COMMIT_SHA
      ? process.env.VERCEL_GIT_COMMIT_SHA.slice(0, 7)
      : "unpushed",
  };
}

export function getContactEndpointSnapshot(): ContactEndpointSnapshot {
  const hasUpstash = Boolean(
    process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
  );

  return {
    resendConfigured: Boolean(process.env.RESEND_API_KEY),
    rateLimiterBackend: hasUpstash ? "upstash-redis" : "in-memory",
    recipientConfigured: Boolean(
      process.env.PORTFOLIO_ADMIN_EMAIL || profile.email
    ),
  };
}
