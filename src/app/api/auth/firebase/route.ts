import { NextResponse } from "next/server";
import { z } from "zod";
import { verifyLoginOrigin } from "@/lib/auth/csrf";
import { isAllowedAdminEmail } from "@/lib/auth/google";
import { sanitizeNextPath } from "@/lib/auth/guard";
import {
  getSessionCookieName,
  getSessionCookieOptions,
  signSessionToken,
} from "@/lib/auth/session";
import {
  getAdminAuth,
  isFirebaseAdminConfigured,
} from "@/lib/firebase/admin";

const firebaseLoginSchema = z.object({
  idToken: z.string().min(20, "Missing Firebase ID token."),
  next: z.string().optional(),
});

export async function POST(request: Request) {
  if (!verifyLoginOrigin(request)) {
    return NextResponse.json({ error: "Forbidden origin." }, { status: 403 });
  }

  if (!isFirebaseAdminConfigured()) {
    return NextResponse.json(
      { error: "Firebase Admin credentials are not configured." },
      { status: 503 }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = firebaseLoginSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid request." },
      { status: 400 }
    );
  }

  try {
    const adminAuth = await getAdminAuth();
    const decoded = await adminAuth.verifyIdToken(parsed.data.idToken);

    if (!decoded.email || !decoded.email_verified) {
      return NextResponse.json(
        { error: "Verified Google email is required." },
        { status: 401 }
      );
    }

    const isOwner = isAllowedAdminEmail(decoded.email, decoded.email_verified);
    const role = isOwner ? "owner" : "visitor";
    const name = typeof decoded.name === "string" ? decoded.name : undefined;

    const sessionToken = await signSessionToken(
      decoded.email.toLowerCase(),
      role,
      name
    );

    let redirectTo = sanitizeNextPath(
      parsed.data.next,
      isOwner ? "/dashboard" : "/resume"
    );
    if (!isOwner && redirectTo.startsWith("/dashboard")) {
      redirectTo = "/resume";
    }

    const response = NextResponse.json({
      ok: true,
      role,
      redirectTo,
    });
    response.cookies.set(
      getSessionCookieName(),
      sessionToken,
      getSessionCookieOptions()
    );
    response.headers.set("Cache-Control", "no-store, private");
    return response;
  } catch (err) {
    console.error("[portfolio:auth] Firebase sign-in verification failed:", err);
    return NextResponse.json(
      { error: "Invalid or expired Firebase sign-in token." },
      { status: 401 }
    );
  }
}
