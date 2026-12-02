import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { signSessionToken, verifySessionToken } from "@/lib/auth/session";
import { sanitizeNextPath } from "@/lib/auth/guard";

describe("session JWT and redirect sanitization", () => {
  const originalSecret = process.env.AUTH_SESSION_SECRET;

  beforeEach(() => {
    process.env.AUTH_SESSION_SECRET =
      "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef";
  });

  afterEach(() => {
    process.env.AUTH_SESSION_SECRET = originalSecret;
  });

  it("signs and verifies owner and visitor session tokens", async () => {
    const ownerToken = await signSessionToken(
      "dharampatel8171@gmail.com",
      "owner",
      "Dharam Patel"
    );
    const ownerSession = await verifySessionToken(ownerToken);
    expect(ownerSession?.sub).toBe("dharampatel8171@gmail.com");
    expect(ownerSession?.role).toBe("owner");
    expect(ownerSession?.name).toBe("Dharam Patel");

    const visitorToken = await signSessionToken("visitor@example.com", "visitor");
    const visitorSession = await verifySessionToken(visitorToken);
    expect(visitorSession?.sub).toBe("visitor@example.com");
    expect(visitorSession?.role).toBe("visitor");
  });

  it("rejects tampered tokens", async () => {
    const token = await signSessionToken("dharampatel8171@gmail.com");
    const tampered = `${token.slice(0, -4)}zzzz`;
    expect(await verifySessionToken(tampered)).toBeNull();
  });

  it("blocks open-redirect paths in sanitizeNextPath", () => {
    expect(sanitizeNextPath("/dashboard")).toBe("/dashboard");
    expect(sanitizeNextPath("//evil.com")).toBe("/resume");
    expect(sanitizeNextPath("https://evil.com")).toBe("/resume");
    expect(sanitizeNextPath("/\\evil.com")).toBe("/resume");
    expect(sanitizeNextPath(undefined)).toBe("/resume");
  });
});
