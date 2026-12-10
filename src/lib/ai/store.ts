import { getAdminDb, isFirebaseAdminConfigured } from "@/lib/firebase/admin";
import type { AtsReport, AtsResumeData } from "./schema";

const USER_RESUMES_COLLECTION = "user_resumes";

export interface StoredUserResume {
  id: string;
  userEmail: string;
  userName: string;
  targetRole: string;
  readinessScore: number;
  mode: "chat" | "generate" | "import";
  resume: AtsResumeData;
  atsReport: AtsReport;
  updatedAt: string;
}

function docIdForEmail(email: string): string {
  return email.trim().toLowerCase().replace(/[^a-z0-9._-]/g, "_");
}

function hasMeaningfulResumeContent(resume: AtsResumeData): boolean {
  return (
    resume.skillCategories.length > 0 ||
    resume.educationEntries.length > 0 ||
    resume.experienceEntries.length > 0 ||
    resume.projects.length > 0 ||
    resume.certifications.length > 0 ||
    Boolean(resume.profile.summary)
  );
}

export async function saveUserResumeDraft(params: {
  userEmail: string;
  userName?: string;
  targetRole?: string;
  mode: "chat" | "generate" | "import";
  resume: AtsResumeData;
  atsReport: AtsReport;
}): Promise<boolean> {
  if (!isFirebaseAdminConfigured() || !hasMeaningfulResumeContent(params.resume)) {
    return false;
  }

  const db = await getAdminDb();
  const email = params.userEmail.trim().toLowerCase();
  const docId = docIdForEmail(email);

  await db
    .collection(USER_RESUMES_COLLECTION)
    .doc(docId)
    .set(
      {
        userEmail: email,
        userName: params.userName || params.resume.profile.name || "Visitor",
        targetRole: params.targetRole || params.resume.profile.roleTitle || "",
        readinessScore: params.atsReport.readinessScore,
        mode: params.mode,
        resume: params.resume,
        atsReport: params.atsReport,
        updatedAt: new Date().toISOString(),
      },
      { merge: true }
    );

  return true;
}

export async function getUserResumeDraft(
  userEmail: string
): Promise<StoredUserResume | null> {
  if (!isFirebaseAdminConfigured()) {
    return null;
  }

  try {
    const db = await getAdminDb();
    const docId = docIdForEmail(userEmail);
    const snap = await db.collection(USER_RESUMES_COLLECTION).doc(docId).get();
    if (!snap.exists) return null;

    const data = snap.data();
    if (!data?.resume) return null;

    return {
      id: snap.id,
      userEmail: String(data.userEmail ?? userEmail),
      userName: String(data.userName ?? ""),
      targetRole: String(data.targetRole ?? ""),
      readinessScore: Number(data.readinessScore ?? 0),
      mode: (data.mode as StoredUserResume["mode"]) ?? "chat",
      resume: data.resume as AtsResumeData,
      atsReport: (data.atsReport as AtsReport) ?? {
        readinessScore: 0,
        matchedKeywords: [],
        missingKeywords: [],
        improvements: [],
      },
      updatedAt: String(data.updatedAt ?? ""),
    };
  } catch {
    return null;
  }
}

export async function listUserResumes(
  limit = 50
): Promise<StoredUserResume[]> {
  if (!isFirebaseAdminConfigured()) {
    return [];
  }

  const db = await getAdminDb();
  const snapshot = await db
    .collection(USER_RESUMES_COLLECTION)
    .orderBy("updatedAt", "desc")
    .limit(limit)
    .get();

  return snapshot.docs.map(
    (doc: { id: string; data: () => Record<string, unknown> }) => {
      const d = doc.data();
      return {
        id: doc.id,
        userEmail: String(d.userEmail ?? ""),
        userName: String(d.userName ?? "Visitor"),
        targetRole: String(d.targetRole ?? ""),
        readinessScore: Number(d.readinessScore ?? 0),
        mode: (d.mode as StoredUserResume["mode"]) ?? "chat",
        resume: d.resume as AtsResumeData,
        atsReport: (d.atsReport as AtsReport) ?? {
          readinessScore: 0,
          matchedKeywords: [],
          missingKeywords: [],
          improvements: [],
        },
        updatedAt: String(d.updatedAt ?? ""),
      };
    }
  );
}
