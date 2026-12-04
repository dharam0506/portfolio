import { afterEach, describe, expect, it } from "vitest";
import { portfolioContentSchema } from "@/lib/content/schema";
import {
  getDefaultPortfolioContent,
  getPortfolioContent,
} from "@/lib/content/store";

describe("Firestore portfolio content schema & fallback", () => {
  const originalProjectId = process.env.FIREBASE_PROJECT_ID;
  const originalClientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const originalPrivateKey = process.env.FIREBASE_PRIVATE_KEY;

  afterEach(() => {
    process.env.FIREBASE_PROJECT_ID = originalProjectId;
    process.env.FIREBASE_CLIENT_EMAIL = originalClientEmail;
    process.env.FIREBASE_PRIVATE_KEY = originalPrivateKey;
  });

  it("validates the default resume dataset cleanly", () => {
    const defaults = getDefaultPortfolioContent();
    const parsed = portfolioContentSchema.safeParse(defaults);
    expect(parsed.success).toBe(true);
  });

  it("rejects invalid project slugs", () => {
    const defaults = getDefaultPortfolioContent();
    const bad = {
      ...defaults,
      projects: [
        {
          ...defaults.projects[0]!,
          slug: "Invalid Slug With Spaces",
        },
      ],
    };
    const parsed = portfolioContentSchema.safeParse(bad);
    expect(parsed.success).toBe(false);
  });

  it("falls back to default resume content when Firebase Admin is unset", async () => {
    delete process.env.FIREBASE_PROJECT_ID;
    delete process.env.FIREBASE_CLIENT_EMAIL;
    delete process.env.FIREBASE_PRIVATE_KEY;
    const result = await getPortfolioContent();
    expect(result.source).toBe("default");
    expect(result.content.profile.name).toBe("Dharam Patel");
    expect(result.content.projects).toHaveLength(5);
  });
});
