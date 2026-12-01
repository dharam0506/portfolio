import {
  certifications,
  educationEntries,
  experienceEntries,
  profile,
  projects,
  researchPublication,
  skillCategories,
} from "@/data";
import {
  ensurePortfolioTables,
  getSql,
  isDatabaseConfigured,
} from "@/lib/db/neon";
import { portfolioContentSchema, type PortfolioContent } from "./schema";

export interface StoredContactMessage {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

export function getDefaultPortfolioContent(): PortfolioContent {
  return {
    profile,
    skillCategories,
    educationEntries,
    researchPublication,
    certifications,
    experienceEntries,
    projects,
  };
}

export async function getPortfolioContent(): Promise<{
  content: PortfolioContent;
  source: "neon" | "default";
}> {
  const fallback = getDefaultPortfolioContent();

  if (!isDatabaseConfigured()) {
    return { content: fallback, source: "default" };
  }

  try {
    await ensurePortfolioTables();
    const sql = getSql();
    const rows = (await sql`
      SELECT data FROM portfolio_content WHERE id = 'main' LIMIT 1
    `) as { data: unknown }[];

    if (!rows[0]?.data) {
      return { content: fallback, source: "default" };
    }

    const parsed = portfolioContentSchema.safeParse(rows[0].data);
    if (!parsed.success) {
      return { content: fallback, source: "default" };
    }

    return { content: parsed.data, source: "neon" };
  } catch {
    return { content: fallback, source: "default" };
  }
}

export async function savePortfolioContent(
  input: PortfolioContent
): Promise<PortfolioContent> {
  if (!isDatabaseConfigured()) {
    throw new Error("DATABASE_URL is not configured.");
  }

  const validated = portfolioContentSchema.parse(input);
  await ensurePortfolioTables();
  const sql = getSql();

  await sql`
    INSERT INTO portfolio_content (id, data, updated_at)
    VALUES ('main', ${JSON.stringify(validated)}::jsonb, NOW())
    ON CONFLICT (id) DO UPDATE
    SET data = EXCLUDED.data, updated_at = NOW()
  `;

  return validated;
}

export async function resetPortfolioContent(): Promise<PortfolioContent> {
  if (!isDatabaseConfigured()) {
    throw new Error("DATABASE_URL is not configured.");
  }

  await ensurePortfolioTables();
  const sql = getSql();
  await sql`DELETE FROM portfolio_content WHERE id = 'main'`;

  return getDefaultPortfolioContent();
}

export async function listContactMessages(
  limit = 50
): Promise<StoredContactMessage[]> {
  if (!isDatabaseConfigured()) {
    return [];
  }

  await ensurePortfolioTables();
  const sql = getSql();
  const rows = (await sql`
    SELECT id, name, email, subject, message, created_at
    FROM contact_messages
    ORDER BY created_at DESC
    LIMIT ${limit}
  `) as {
    id: number;
    name: string;
    email: string;
    subject: string;
    message: string;
    created_at: string | Date;
  }[];

  return rows.map((r) => ({
    id: r.id,
    name: r.name,
    email: r.email,
    subject: r.subject,
    message: r.message,
    createdAt:
      r.created_at instanceof Date
        ? r.created_at.toISOString()
        : String(r.created_at),
  }));
}
