import { beforeEach, describe, expect, it } from "vitest";
import {
  checkLoginRateLimit,
  clearMemoryRateLimitForTests,
} from "@/lib/auth/rate-limit";

describe("login sliding-window rate limiter", () => {
  beforeEach(() => {
    clearMemoryRateLimitForTests();
  });

  it("allows 5 attempts and blocks the 6th", async () => {
    const key = "127.0.0.1:dharam@example.com";
    for (let i = 0; i < 5; i += 1) {
      const result = await checkLoginRateLimit(key);
      expect(result.allowed).toBe(true);
    }

    const blocked = await checkLoginRateLimit(key);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);
  });
});
