import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getSessionCookieName, verifySessionToken } from "./session";
import type { PortfolioSession } from "./types";

export function sanitizeNextPath(
  nextPath: string | null | undefined,
  fallback = "/dashboard"
): string {
  if (!nextPath) return fallback;
  if (!nextPath.startsWith("/")) return fallback;
  if (nextPath.startsWith("//") || nextPath.startsWith("/\\")) {
    return fallback;
  }
  return nextPath;
}

export async function getPortfolioSession(): Promise<PortfolioSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(getSessionCookieName())?.value;
  return verifySessionToken(token);
}

export async function requirePortfolioSession(
  redirectNext = "/dashboard"
): Promise<PortfolioSession> {
  const session = await getPortfolioSession();
  if (!session) {
    const safeNext = sanitizeNextPath(redirectNext);
    redirect(`/login?next=${encodeURIComponent(safeNext)}`);
  }
  return session;
}
