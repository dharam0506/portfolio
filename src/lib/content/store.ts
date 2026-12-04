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
  getAdminDb,
  isFirebaseAdminConfigured,
} from "@/lib/firebase/admin";
import { portfolioContentSchema, type PortfolioContent } from "./schema";

const CONTENT_COLLECTION = "portfolio_content";
const CONTENT_DOC_ID = "main";
const MESSAGES_COLLECTION = "contact_messages";

export interface StoredContactMessage {
  id: string;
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
  source: "firestore" | "default";
}> {
  const fallback = getDefaultPortfolioContent();

  if (!isFirebaseAdminConfigured()) {
    return { content: fallback, source: "default" };
  }

  try {
    const db = await getAdminDb();
    const snap = await db
      .collection(CONTENT_COLLECTION)
      .doc(CONTENT_DOC_ID)
      .get();

    if (!snap.exists) {
      return { content: fallback, source: "default" };
    }

    const data = snap.data()?.data;
    const parsed = portfolioContentSchema.safeParse(data);
    if (!parsed.success) {
      return { content: fallback, source: "default" };
    }

    return { content: parsed.data, source: "firestore" };
  } catch {
    return { content: fallback, source: "default" };
  }
}

export async function savePortfolioContent(
  input: PortfolioContent
): Promise<PortfolioContent> {
  if (!isFirebaseAdminConfigured()) {
    throw new Error("Firebase Admin is not configured.");
  }

  const validated = portfolioContentSchema.parse(input);
  const db = await getAdminDb();

  await db
    .collection(CONTENT_COLLECTION)
    .doc(CONTENT_DOC_ID)
    .set({
      data: validated,
      updatedAt: new Date().toISOString(),
    });

  return validated;
}

export async function resetPortfolioContent(): Promise<PortfolioContent> {
  if (!isFirebaseAdminConfigured()) {
    throw new Error("Firebase Admin is not configured.");
  }

  const db = await getAdminDb();
  await db.collection(CONTENT_COLLECTION).doc(CONTENT_DOC_ID).delete();

  return getDefaultPortfolioContent();
}

export async function listContactMessages(
  limit = 50
): Promise<StoredContactMessage[]> {
  if (!isFirebaseAdminConfigured()) {
    return [];
  }

  const db = await getAdminDb();
  const snapshot = await db
    .collection(MESSAGES_COLLECTION)
    .orderBy("createdAt", "desc")
    .limit(limit)
    .get();

  return snapshot.docs.map((doc: { id: string; data: () => Record<string, unknown> }) => {
    const d = doc.data();
    return {
      id: doc.id,
      name: String(d.name ?? ""),
      email: String(d.email ?? ""),
      subject: String(d.subject ?? ""),
      message: String(d.message ?? ""),
      createdAt: String(d.createdAt ?? ""),
    };
  });
}
