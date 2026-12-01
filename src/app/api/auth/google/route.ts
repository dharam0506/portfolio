import { NextResponse } from "next/server";
import { sanitizeNextPath } from "@/lib/auth/guard";
import {
  OAUTH_STATE_COOKIE,
  generatePkcePair,
  getGoogleCallbackUrl,
  signOAuthStateCookie,
} from "@/lib/auth/google";
import { getSessionCookieOptions } from "@/lib/auth/session";

export async function GET(request: Request) {
  const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();
  const adminEmail = process.env.PORTFOLIO_ADMIN_EMAIL?.trim();
  const sessionSecret = process.env.AUTH_SESSION_SECRET?.trim();

  if (
    !clientId ||
    !clientSecret ||
    !adminEmail ||
    !sessionSecret ||
    sessionSecret.length < 32
  ) {
    return NextResponse.redirect(
      new URL("/login?error=not_configured", request.url)
    );
  }

  const reqUrl = new URL(request.url);
  const safeNext = sanitizeNextPath(reqUrl.searchParams.get("next"));
  const { codeVerifier, codeChallenge, state } = generatePkcePair();
  const signedState = await signOAuthStateCookie({
    state,
    codeVerifier,
    next: safeNext,
  });

  const redirectUri = getGoogleCallbackUrl(request.url);
  const googleAuthUrl = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  googleAuthUrl.searchParams.set("client_id", clientId);
  googleAuthUrl.searchParams.set("redirect_uri", redirectUri);
  googleAuthUrl.searchParams.set("response_type", "code");
  googleAuthUrl.searchParams.set("scope", "openid email profile");
  googleAuthUrl.searchParams.set("state", state);
  googleAuthUrl.searchParams.set("code_challenge", codeChallenge);
  googleAuthUrl.searchParams.set("code_challenge_method", "S256");
  googleAuthUrl.searchParams.set("prompt", "select_account");

  const response = NextResponse.redirect(googleAuthUrl);
  response.cookies.set(OAUTH_STATE_COOKIE, signedState, {
    ...getSessionCookieOptions(600),
  });
  response.headers.set("Cache-Control", "no-store, private");
  return response;
}
