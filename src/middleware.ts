import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getSessionCookieName, verifySessionToken } from "@/lib/auth/session";
import { sanitizeNextPath } from "@/lib/auth/guard";

function applyPrivateSecurityHeaders(response: NextResponse): NextResponse {
  response.headers.set("Cache-Control", "no-store, private");
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}

export async function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const token = request.cookies.get(getSessionCookieName())?.value;
  const session = await verifySessionToken(token);

  if (pathname.startsWith("/api/dashboard")) {
    if (!session) {
      return applyPrivateSecurityHeaders(
        NextResponse.json({ error: "Unauthorized" }, { status: 401 })
      );
    }
    if (session.role !== "owner") {
      return applyPrivateSecurityHeaders(
        NextResponse.json({ error: "Forbidden" }, { status: 403 })
      );
    }
    return applyPrivateSecurityHeaders(NextResponse.next());
  }

  if (pathname.startsWith("/dashboard")) {
    if (!session) {
      const requested = sanitizeNextPath(`${pathname}${search}`, "/dashboard");
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("next", requested);
      return applyPrivateSecurityHeaders(NextResponse.redirect(loginUrl));
    }
    if (session.role !== "owner") {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("error", "owner_only");
      return applyPrivateSecurityHeaders(NextResponse.redirect(loginUrl));
    }
    return applyPrivateSecurityHeaders(NextResponse.next());
  }

  if (pathname.startsWith("/resume")) {
    if (!session) {
      const fallback = pathname.startsWith("/resume-builder")
        ? "/resume-builder"
        : "/resume";
      const requested = sanitizeNextPath(`${pathname}${search}`, fallback);
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("next", requested);
      return applyPrivateSecurityHeaders(NextResponse.redirect(loginUrl));
    }
    return applyPrivateSecurityHeaders(NextResponse.next());
  }

  if (pathname === "/login") {
    const errorParam = request.nextUrl.searchParams.get("error");
    if (session && !errorParam) {
      const defaultTarget =
        session.role === "owner" ? "/dashboard" : "/resume";
      const nextParam = sanitizeNextPath(
        request.nextUrl.searchParams.get("next"),
        defaultTarget
      );
      if (nextParam.startsWith("/dashboard") && session.role !== "owner") {
        return applyPrivateSecurityHeaders(NextResponse.next());
      }
      const resolvedTarget =
        session.role === "owner" && nextParam === "/resume"
          ? "/dashboard"
          : nextParam;
      return applyPrivateSecurityHeaders(
        NextResponse.redirect(new URL(resolvedTarget, request.url))
      );
    }
    return applyPrivateSecurityHeaders(NextResponse.next());
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/api/dashboard/:path*",
    "/resume",
    "/resume-builder",
    "/login",
  ],
};
