import { NextResponse } from "next/server";
import { verifyLoginOrigin } from "@/lib/auth/csrf";
import {
  getSessionCookieName,
  getSessionCookieOptions,
} from "@/lib/auth/session";

export async function POST(request: Request) {
  if (!verifyLoginOrigin(request)) {
    return NextResponse.json(
      { error: "Forbidden origin." },
      { status: 403 }
    );
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(getSessionCookieName(), "", getSessionCookieOptions(0));
  response.headers.set("Cache-Control", "no-store, private");
  return response;
}
