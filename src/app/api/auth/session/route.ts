import { NextResponse } from "next/server";
import { getPortfolioSession } from "@/lib/auth/guard";
import type { SessionStatusResponse } from "@/lib/auth/types";

export async function GET() {
  const session = await getPortfolioSession();

  const body: SessionStatusResponse = session
    ? {
        authenticated: true,
        email: session.sub,
        role: session.role,
        name: session.name,
        expiresAt: new Date(session.exp * 1000).toISOString(),
      }
    : { authenticated: false };

  const response = NextResponse.json(body);
  response.headers.set("Cache-Control", "no-store, private");
  return response;
}
