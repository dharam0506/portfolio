import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: () => undefined,
  }),
}));

import { jsPDF } from "jspdf";
import { extractTextFromPdfBuffer } from "@/lib/ai/pdf-text";
import { retrieveAtsContext } from "@/lib/ai/rag";
import { atsResumeSchema, resumeBuilderRequestSchema } from "@/lib/ai/schema";
import { getConfiguredAiProvider } from "@/lib/ai/client";
import { POST } from "@/app/api/ai/resume-builder/route";

describe("AI ATS Resume Builder RAG & Schemas", () => {
  const originalOpenAi = process.env.OPENAI_API_KEY;
  const originalGemini = process.env.GEMINI_API_KEY;

  afterEach(() => {
    process.env.OPENAI_API_KEY = originalOpenAi;
    process.env.GEMINI_API_KEY = originalGemini;
  });

  it("retrieves AI/ML guide and extracts Job Description keywords", () => {
    const context = retrieveAtsContext(
      "AI Engineer",
      "Looking for an engineer skilled in Python, FastAPI, LangChain, PyTorch, and RAG pipelines."
    );
    expect(context.roleGuide.id).toBe("ai-ml");
    expect(context.jdKeywords.some((k) => k.toLowerCase() === "python")).toBe(true);
    expect(context.jdKeywords.some((k) => k.toLowerCase() === "fastapi")).toBe(true);
    expect(context.formattingRules.length).toBeGreaterThan(2);
  });

  it("validates fresher resumes with empty optional sections", () => {
    const parsed = atsResumeSchema.safeParse({
      profile: {
        name: "Jane Doe",
        email: "jane@example.com",
      },
      educationEntries: [
        {
          id: "edu-1",
          degree: "B.Tech Computer Science",
          institution: "Example University",
        },
      ],
    });
    expect(parsed.success).toBe(true);
  });

  it("rejects oversized Job Descriptions in request schema", () => {
    const parsed = resumeBuilderRequestSchema.safeParse({
      mode: "chat",
      jobDescription: "x".repeat(6500),
    });
    expect(parsed.success).toBe(false);
  });

  it("detects configured AI provider cleanly", () => {
    delete process.env.OPENAI_API_KEY;
    delete process.env.GEMINI_API_KEY;
    expect(getConfiguredAiProvider()).toBeNull();

    process.env.OPENAI_API_KEY = "sk-test-123";
    expect(getConfiguredAiProvider()).toBe("openai");
  });

  it("blocks unauthenticated requests to POST /api/ai/resume-builder", async () => {
    const req = new Request("http://localhost:3000/api/ai/resume-builder", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Host: "localhost:3000",
        Origin: "http://localhost:3000",
      },
      body: JSON.stringify({ mode: "chat", messages: [] }),
    });
    const res = await POST(req);
    expect(res.status).toBe(401);
  });

  it("extracts selectable text from a jsPDF-generated resume via pdf2json", async () => {
    const doc = new jsPDF({ unit: "pt", format: "letter" });
    doc.text("Dharam Patel", 50, 50);
    doc.text("Software Developer | TypeScript, Next.js, Python", 50, 70);
    const buffer = Buffer.from(doc.output("arraybuffer"));
    const text = await extractTextFromPdfBuffer(buffer);
    expect(text).toContain("Dharam Patel");
    expect(text).toContain("TypeScript");
  });
});
