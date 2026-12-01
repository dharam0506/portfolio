import { createHash, randomBytes } from "node:crypto";
import { SignJWT, jwtVerify } from "jose";

export const OAUTH_STATE_COOKIE = "portfolio_oauth_state";
const STATE_TTL_SECONDS = 600; // 10 minutes

export interface OAuthStatePayload {
  state: string;
  codeVerifier: string;
  next: string;
}

function getSecretKey(): Uint8Array {
  const secret = process.env.AUTH_SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error(
      "AUTH_SESSION_SECRET is missing or shorter than 32 characters."
    );
  }
  return new TextEncoder().encode(secret);
}

export function generatePkcePair(): {
  codeVerifier: string;
  codeChallenge: string;
  state: string;
} {
  const codeVerifier = randomBytes(32).toString("base64url");
  const codeChallenge = createHash("sha256")
    .update(codeVerifier)
    .digest("base64url");
  const state = randomBytes(16).toString("hex");
  return { codeVerifier, codeChallenge, state };
}

export async function signOAuthStateCookie(
  payload: OAuthStatePayload
): Promise<string> {
  return new SignJWT({
    state: payload.state,
    codeVerifier: payload.codeVerifier,
    next: payload.next,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${STATE_TTL_SECONDS}s`)
    .sign(getSecretKey());
}

export async function verifyOAuthStateCookie(
  token: string | undefined
): Promise<OAuthStatePayload | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, getSecretKey(), {
      algorithms: ["HS256"],
    });
    if (
      typeof payload.state !== "string" ||
      typeof payload.codeVerifier !== "string" ||
      typeof payload.next !== "string"
    ) {
      return null;
    }
    return {
      state: payload.state,
      codeVerifier: payload.codeVerifier,
      next: payload.next,
    };
  } catch {
    return null;
  }
}

export function getGoogleCallbackUrl(requestUrl: string): string {
  const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configuredSiteUrl) {
    return `${configuredSiteUrl.replace(/\/$/, "")}/api/auth/google/callback`;
  }
  const url = new URL(requestUrl);
  return `${url.origin}/api/auth/google/callback`;
}

export function isAllowedAdminEmail(
  email: string | undefined,
  emailVerified: boolean | undefined
): boolean {
  if (!email || !emailVerified) return false;
  const configuredEmail = process.env.PORTFOLIO_ADMIN_EMAIL?.trim().toLowerCase();
  if (!configuredEmail) return false;
  return email.trim().toLowerCase() === configuredEmail;
}
