import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  generatePkcePair,
  getGoogleCallbackUrl,
  isAllowedAdminEmail,
  signOAuthStateCookie,
  verifyOAuthStateCookie,
} from "@/lib/auth/google";

describe("Google OAuth 2.0 + PKCE helpers", () => {
  const originalSecret = process.env.AUTH_SESSION_SECRET;
  const originalAdmin = process.env.PORTFOLIO_ADMIN_EMAIL;
  const originalSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;

  beforeEach(() => {
    process.env.AUTH_SESSION_SECRET =
      "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef";
    process.env.PORTFOLIO_ADMIN_EMAIL = "dharampatel8171@gmail.com";
  });

  afterEach(() => {
    process.env.AUTH_SESSION_SECRET = originalSecret;
    process.env.PORTFOLIO_ADMIN_EMAIL = originalAdmin;
    process.env.NEXT_PUBLIC_SITE_URL = originalSiteUrl;
  });

  it("generates unique PKCE verifier/challenge and state", () => {
    const a = generatePkcePair();
    const b = generatePkcePair();
    expect(a.codeVerifier).not.toBe(b.codeVerifier);
    expect(a.codeChallenge).toBeTruthy();
    expect(a.state).toHaveLength(32);
  });

  it("signs and verifies OAuth state cookie", async () => {
    const signed = await signOAuthStateCookie({
      state: "abc123",
      codeVerifier: "verifier123",
      next: "/dashboard",
    });
    const verified = await verifyOAuthStateCookie(signed);
    expect(verified).toEqual({
      state: "abc123",
      codeVerifier: "verifier123",
      next: "/dashboard",
    });
    expect(await verifyOAuthStateCookie(`${signed}tampered`)).toBeNull();
  });

  it("enforces verified owner email allowlist", () => {
    expect(isAllowedAdminEmail("dharampatel8171@gmail.com", true)).toBe(true);
    expect(isAllowedAdminEmail("DHARAMPATEL8171@GMAIL.COM", true)).toBe(true);
    expect(isAllowedAdminEmail("dharampatel8171@gmail.com", false)).toBe(false);
    expect(isAllowedAdminEmail("other@gmail.com", true)).toBe(false);
  });

  it("builds Google callback URL from NEXT_PUBLIC_SITE_URL or request origin", () => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://portfolio.vercel.app/";
    expect(getGoogleCallbackUrl("http://localhost:3000/api/auth/google")).toBe(
      "https://portfolio.vercel.app/api/auth/google/callback"
    );
    delete process.env.NEXT_PUBLIC_SITE_URL;
    expect(getGoogleCallbackUrl("http://localhost:3000/api/auth/google")).toBe(
      "http://localhost:3000/api/auth/google/callback"
    );
  });
});
