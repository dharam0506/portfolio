import { SignJWT, jwtVerify } from "jose";
import type { PortfolioSession, SessionRole } from "./types";

export const SESSION_TTL_SECONDS = 28800; // 8 hours

export function getSessionCookieName(): string {
  return process.env.NODE_ENV === "production"
    ? "__Host-portfolio_session"
    : "portfolio_session";
}

function getSessionSecretKey(): Uint8Array | null {
  const secret = process.env.AUTH_SESSION_SECRET;
  if (!secret || secret.length < 32) {
    return null;
  }
  return new TextEncoder().encode(secret);
}

export async function signSessionToken(
  email: string,
  role: SessionRole = "owner",
  name?: string
): Promise<string> {
  const key = getSessionSecretKey();
  if (!key) {
    throw new Error(
      "AUTH_SESSION_SECRET is missing or shorter than 32 characters."
    );
  }

  return new SignJWT({ sub: email, role, ...(name ? { name } : {}) })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_TTL_SECONDS}s`)
    .sign(key);
}

export async function verifySessionToken(
  token: string | undefined
): Promise<PortfolioSession | null> {
  if (!token) return null;
  const key = getSessionSecretKey();
  if (!key) return null;

  try {
    const { payload } = await jwtVerify(token, key, {
      algorithms: ["HS256"],
    });

    if (
      typeof payload.sub !== "string" ||
      typeof payload.iat !== "number" ||
      typeof payload.exp !== "number"
    ) {
      return null;
    }

    const role: SessionRole =
      payload.role === "owner" || payload.role === "visitor"
        ? payload.role
        : "visitor";

    return {
      sub: payload.sub,
      role,
      name: typeof payload.name === "string" ? payload.name : undefined,
      iat: payload.iat,
      exp: payload.exp,
    };
  } catch {
    return null;
  }
}

export function getSessionCookieOptions(maxAgeSeconds = SESSION_TTL_SECONDS) {
  const isProd = process.env.NODE_ENV === "production";
  return {
    httpOnly: true,
    secure: isProd,
    sameSite: "lax" as const,
    path: "/",
    maxAge: maxAgeSeconds,
  };
}
