import { afterEach, describe, expect, it } from "vitest";
import { portfolioContentSchema } from "@/lib/content/schema";
import {
  getDefaultPortfolioContent,
  getPortfolioContent,
} from "@/lib/content/store";

describe("Neon portfolio content schema & fallback", () => {
  const originalDbUrl = process.env.DATABASE_URL;

  afterEach(() => {
    process.env.DATABASE_URL = originalDbUrl;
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

  it("falls back to default resume content when DATABASE_URL is unset", async () => {
    delete process.env.DATABASE_URL;
    const result = await getPortfolioContent();
    expect(result.source).toBe("default");
    expect(result.content.profile.name).toBe("Dharam Patel");
    expect(result.content.projects).toHaveLength(4);
  });
});
