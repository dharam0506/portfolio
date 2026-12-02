import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  OAUTH_STATE_COOKIE,
  getGoogleCallbackUrl,
  isAllowedAdminEmail,
  verifyOAuthStateCookie,
} from "@/lib/auth/google";
import { sanitizeNextPath } from "@/lib/auth/guard";
import {
  getSessionCookieName,
  getSessionCookieOptions,
  signSessionToken,
} from "@/lib/auth/session";

interface GoogleTokenResponse {
  access_token?: string;
  error?: string;
}

interface GoogleUserInfo {
  email?: string;
  email_verified?: boolean;
  name?: string;
}

function redirectWithError(requestUrl: string, errorCode: string): NextResponse {
  const res = NextResponse.redirect(
    new URL(`/login?error=${encodeURIComponent(errorCode)}`, requestUrl)
  );
  res.cookies.set(OAUTH_STATE_COOKIE, "", getSessionCookieOptions(0));
  res.headers.set("Cache-Control", "no-store, private");
  return res;
}

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const stateParam = request.nextUrl.searchParams.get("state");
  const oauthError = request.nextUrl.searchParams.get("error");

  if (oauthError) {
    return redirectWithError(request.url, "google_denied");
  }

  if (!code || !stateParam) {
    return redirectWithError(request.url, "invalid_callback");
  }

  const storedState = await verifyOAuthStateCookie(
    request.cookies.get(OAUTH_STATE_COOKIE)?.value
  );

  if (!storedState || storedState.state !== stateParam) {
    return redirectWithError(request.url, "invalid_state");
  }

  const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();
  if (!clientId || !clientSecret) {
    return redirectWithError(request.url, "not_configured");
  }

  try {
    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: getGoogleCallbackUrl(request.url),
        grant_type: "authorization_code",
        code_verifier: storedState.codeVerifier,
      }),
    });

    if (!tokenRes.ok) {
      return redirectWithError(request.url, "token_exchange_failed");
    }

    const tokenData = (await tokenRes.json()) as GoogleTokenResponse;
    if (!tokenData.access_token) {
      return redirectWithError(request.url, "token_exchange_failed");
    }

    const userRes = await fetch(
      "https://openidconnect.googleapis.com/v1/userinfo",
      {
        headers: { Authorization: `Bearer ${tokenData.access_token}` },
      }
    );

    if (!userRes.ok) {
      return redirectWithError(request.url, "userinfo_failed");
    }

    const userInfo = (await userRes.json()) as GoogleUserInfo;
    if (!userInfo.email || !userInfo.email_verified) {
      return redirectWithError(request.url, "userinfo_failed");
    }

    const isOwner = isAllowedAdminEmail(userInfo.email, userInfo.email_verified);
    const role = isOwner ? "owner" : "visitor";
    const sessionToken = await signSessionToken(
      userInfo.email.toLowerCase(),
      role,
      userInfo.name
    );

    let safeNext = sanitizeNextPath(
      storedState.next,
      isOwner ? "/dashboard" : "/resume"
    );
    if (!isOwner && safeNext.startsWith("/dashboard")) {
      safeNext = "/resume";
    }

    const response = NextResponse.redirect(new URL(safeNext, request.url));
    response.cookies.set(OAUTH_STATE_COOKIE, "", getSessionCookieOptions(0));
    response.cookies.set(
      getSessionCookieName(),
      sessionToken,
      getSessionCookieOptions()
    );
    response.headers.set("Cache-Control", "no-store, private");
    return response;
  } catch {
    return redirectWithError(request.url, "oauth_error");
  }
}
