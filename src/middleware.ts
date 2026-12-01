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
    return applyPrivateSecurityHeaders(NextResponse.next());
  }

  if (pathname.startsWith("/dashboard")) {
    if (!session) {
      const requested = sanitizeNextPath(`${pathname}${search}`);
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("next", requested);
      return applyPrivateSecurityHeaders(NextResponse.redirect(loginUrl));
    }
    return applyPrivateSecurityHeaders(NextResponse.next());
  }

  if (pathname === "/login") {
    if (session) {
      const nextParam = sanitizeNextPath(
        request.nextUrl.searchParams.get("next")
      );
      return applyPrivateSecurityHeaders(
        NextResponse.redirect(new URL(nextParam, request.url))
      );
    }
    return applyPrivateSecurityHeaders(NextResponse.next());
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/api/dashboard/:path*", "/login"],
};
