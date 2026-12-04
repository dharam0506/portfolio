import type { App } from "firebase-admin/app";
import type { Auth } from "firebase-admin/auth";
import type { Firestore } from "firebase-admin/firestore";

export function isFirebaseAdminConfigured(): boolean {
  return Boolean(
    process.env.FIREBASE_PROJECT_ID?.trim() &&
      process.env.FIREBASE_CLIENT_EMAIL?.trim() &&
      process.env.FIREBASE_PRIVATE_KEY?.trim()
  );
}

function getPrivateKey(): string {
  const raw = process.env.FIREBASE_PRIVATE_KEY ?? "";
  return raw.replace(/\\n/g, "\n");
}

export async function getFirebaseAdminApp(): Promise<App> {
  const { cert, getApps, initializeApp } = await import("firebase-admin/app");

  if (getApps().length > 0) {
    return getApps()[0]!;
  }

  if (!isFirebaseAdminConfigured()) {
    throw new Error(
      "Firebase Admin credentials (FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY) are not configured."
    );
  }

  return initializeApp({
    credential: cert({
      projectId: process.env.FIREBASE_PROJECT_ID!.trim(),
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL!.trim(),
      privateKey: getPrivateKey(),
    }),
  });
}

export async function getAdminAuth(): Promise<Auth> {
  const [{ getAuth }, app] = await Promise.all([
    import("firebase-admin/auth"),
    getFirebaseAdminApp(),
  ]);
  return getAuth(app);
}

export async function getAdminDb(): Promise<Firestore> {
  const [{ getFirestore }, app] = await Promise.all([
    import("firebase-admin/firestore"),
    getFirebaseAdminApp(),
  ]);
  return getFirestore(app);
}
