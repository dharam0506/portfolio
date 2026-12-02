import { describe, expect, it } from "vitest";
import {
  certifications,
  educationEntries,
  experienceEntries,
  profile,
  projects,
  researchPublication,
  skillCategories,
} from "@/data";

describe("Resume dataset integrity", () => {
  it("contains normalized profile contact and social links", () => {
    expect(profile.name).toBe("Dharam Patel");
    expect(profile.email).toBe("dharampatel8171@gmail.com");
    expect(profile.links.github.href).toBe("https://github.com/dharam0506");
    expect(profile.links.linkedin.href).toBe(
      "https://www.linkedin.com/in/dharam-patel-b86681242/"
    );
  });

  it("includes all 8 technical skill categories", () => {
    expect(skillCategories).toHaveLength(8);
  });

  it("includes all 3 education degrees", () => {
    expect(educationEntries).toHaveLength(3);
    expect(educationEntries[0]?.id).toBe("msc-it");
    expect(educationEntries[2]?.id).toBe("diploma-it");
  });

  it("includes the TradeLogX JETIR research paper and 6 certifications", () => {
    expect(researchPublication.confirmationId).toBe("JETIR2601208");
    expect(researchPublication.url).toContain("JETIR2601208");
    expect(certifications).toHaveLength(6);
    for (const cert of certifications) {
      expect(cert.url).toMatch(/^https:\/\/drive\.google\.com\//);
    }
  });

  it("orders experiences reverse-chronologically (Jet Learn before Ekraft)", () => {
    expect(experienceEntries).toHaveLength(2);
    expect(experienceEntries[0]?.company).toBe("Jet Learn");
    expect(experienceEntries[1]?.company).toBe("Ekraft");
  });

  it("includes all 5 projects with exact GitHub repository URLs", () => {
    expect(projects).toHaveLength(5);
    expect(projects.map((p) => p.githubUrl)).toEqual([
      "https://github.com/dharam0506",
      "https://github.com/dharam0506/hackk",
      "https://github.com/dharam0506/TradeLogX",
      "https://github.com/dharam0506/handwriting-synthesis",
      "https://github.com/dharam0506/Legal-AI",
    ]);
  });
});
