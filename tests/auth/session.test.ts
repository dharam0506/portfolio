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

  it("signs and verifies a valid session token", async () => {
    const token = await signSessionToken("dharampatel8171@gmail.com");
    const session = await verifySessionToken(token);
    expect(session?.sub).toBe("dharampatel8171@gmail.com");
    expect(typeof session?.exp).toBe("number");
  });

  it("rejects tampered tokens", async () => {
    const token = await signSessionToken("dharampatel8171@gmail.com");
    const tampered = `${token.slice(0, -4)}zzzz`;
    expect(await verifySessionToken(tampered)).toBeNull();
  });

  it("blocks open-redirect paths in sanitizeNextPath", () => {
    expect(sanitizeNextPath("/dashboard")).toBe("/dashboard");
    expect(sanitizeNextPath("//evil.com")).toBe("/dashboard");
    expect(sanitizeNextPath("https://evil.com")).toBe("/dashboard");
    expect(sanitizeNextPath("/\\evil.com")).toBe("/dashboard");
    expect(sanitizeNextPath(undefined)).toBe("/dashboard");
  });
});
