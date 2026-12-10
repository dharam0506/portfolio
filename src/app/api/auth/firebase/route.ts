import { createRemoteJWKSet, jwtVerify } from "jose";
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

const FIREBASE_JWKS = createRemoteJWKSet(
  new URL(
    "https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com"
  )
);

function getFirebaseProjectId(): string {
  const raw = (
    process.env.FIREBASE_PROJECT_ID ||
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ||
    ""
  ).trim();
  if (
    (raw.startsWith('"') && raw.endsWith('"')) ||
    (raw.startsWith("'") && raw.endsWith("'"))
  ) {
    return raw.slice(1, -1).trim();
  }
  return raw;
}

const firebaseLoginSchema = z.object({
  idToken: z.string().min(20, "Missing Firebase ID token."),
  next: z.string().optional(),
});

export async function POST(request: Request) {
  if (!verifyLoginOrigin(request)) {
    return NextResponse.json({ error: "Forbidden origin." }, { status: 403 });
  }

  const projectId = getFirebaseProjectId();
  if (!projectId) {
    return NextResponse.json(
      { error: "Firebase project ID is not configured." },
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
    const { payload } = await jwtVerify(parsed.data.idToken, FIREBASE_JWKS, {
      algorithms: ["RS256"],
      issuer: `https://securetoken.google.com/${projectId}`,
      audience: projectId,
    });

    const email = typeof payload.email === "string" ? payload.email : "";
    const emailVerified = payload.email_verified === true;
    const subject = typeof payload.sub === "string" ? payload.sub : "";

    if (!subject || !email || !emailVerified) {
      return NextResponse.json(
        { error: "Verified Google email is required." },
        { status: 401 }
      );
    }

    const isOwner = isAllowedAdminEmail(email, emailVerified);
    const role = isOwner ? "owner" : "visitor";
    const name = typeof payload.name === "string" ? payload.name : undefined;

    const sessionToken = await signSessionToken(
      email.toLowerCase(),
      role,
      name
    );

    let redirectTo = sanitizeNextPath(
      parsed.data.next,
      isOwner ? "/dashboard" : "/resume"
    );
    if (!isOwner && redirectTo.startsWith("/dashboard")) {
      return NextResponse.json(
        {
          error:
            "You are not the owner. You cannot log in to the owner dashboard.",
        },
        { status: 403 }
      );
    }
    if (isOwner && (!parsed.data.next || redirectTo === "/resume")) {
      redirectTo = "/dashboard";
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
