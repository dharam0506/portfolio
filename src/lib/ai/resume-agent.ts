import { callAiJson } from "./client";
import { retrieveAtsContext } from "./rag";
import {
  resumeAgentTurnSchema,
  type AtsResumeData,
  type ResumeAgentTurn,
  type ResumeBuilderRequest,
} from "./schema";

const INTERVIEW_STAGES = [
  "1. Target Role & Job Description",
  "2. Name, Contact & Links",
  "3. Technical Skills",
  "4. Experience & Internships",
  "5. Projects",
  "6. Education",
  "7. Certifications & Final Review",
];

function buildDefaultDraft(userName?: string, userEmail?: string): AtsResumeData {
  return {
    profile: {
      name: userName || "Your Name",
      roleTitle: "",
      location: "",
      email: userEmail || "",
      phone: "",
      phoneHref: "",
      summary: "",
      links: {},
    },
    skillCategories: [],
    educationEntries: [],
    researchPublication: null,
    certifications: [],
    experienceEntries: [],
    projects: [],
  };
}

export async function runResumeBuilderTurn(
  input: ResumeBuilderRequest,
  sessionUser: { email: string; name?: string }
): Promise<ResumeAgentTurn> {
  const rag = retrieveAtsContext(input.targetRole, input.jobDescription);
  const currentDraft =
    input.currentDraft ?? buildDefaultDraft(sessionUser.name, sessionUser.email);

  const systemPrompt = [
    "You are an expert ATS Resume Architect & Career Coach.",
    "Your job is to help the visitor build or upgrade an ATS-friendly, single-column technical resume matching our clean editorial schema.",
    "",
    "STRICT GROUNDING & ANTI-HALLUCINATION RULES:",
    "- NEVER invent fake companies, job titles, degrees, dates, metrics, or skills the user did not provide.",
    "- If the user provides rough notes (e.g. 'built a trading app in python'), rewrite them into crisp ATS bullets using strong action verbs and exact technologies they mentioned.",
    "- If a measurable metric is missing, write a strong qualitative impact statement without fabricating fake percentages.",
    "- Follow these ATS rules:",
    ...rag.formattingRules.map((rule) => `  * ${rule}`),
    "",
    `RETRIEVED ROLE GUIDE (${rag.roleGuide.roleTitle}):`,
    `- Recommended skill category names: ${rag.roleGuide.skillCategoryHints.join(", ")}`,
    `- Example ATS bullets for style reference only (DO NOT copy into user's resume):`,
    ...rag.roleGuide.bulletExamples.map((ex) => `  * ${ex}`),
    rag.jdKeywords.length > 0
      ? `- Target Job Description keywords to weave in naturally where truthful: ${rag.jdKeywords.join(", ")}`
      : "- No Job Description provided yet.",
    "",
    "INTERVIEW STAGES:",
    ...INTERVIEW_STAGES.map((s) => `  ${s}`),
    "",
    "OUTPUT FORMAT:",
    "Return a single valid JSON object matching this exact structure:",
    "{",
    '  "reply": "Friendly, concise 2-4 sentence response asking the next question OR summarizing the ATS upgrades made.",',
    '  "stage": 1..7,',
    '  "stageLabel": "Short stage name",',
    '  "isComplete": boolean,',
    '  "resume": {',
    '    "profile": { "name": "...", "roleTitle": "...", "location": "...", "email": "...", "phone": "...", "phoneHref": "tel:...", "summary": "2-3 line ATS summary", "links": { "linkedin": { "label": "LinkedIn", "handle": "...", "href": "https://..." }, "github": { "label": "GitHub", "handle": "...", "href": "https://..." } } },',
    '    "skillCategories": [{ "id": "cat-1", "category": "Languages", "items": ["Python", "TypeScript"] }],',
    '    "educationEntries": [{ "id": "edu-1", "degree": "...", "institution": "...", "dates": "...", "location": "...", "grade": "" }],',
    '    "researchPublication": null,',
    '    "certifications": [{ "id": "cert-1", "title": "...", "topics": ["..."], "url": "" }],',
    '    "experienceEntries": [{ "id": "exp-1", "role": "...", "company": "...", "dates": "...", "mode": "...", "highlights": ["..."] }],',
    '    "projects": [{ "slug": "proj-1", "title": "...", "date": "...", "stack": ["..."], "highlights": ["..."] }]',
    "  },",
    '  "atsReport": {',
    '    "readinessScore": 0..100,',
    '    "matchedKeywords": ["..."],',
    '    "missingKeywords": ["..."],',
    '    "improvements": ["Short actionable tip"]',
    "  }",
    "}",
  ].join("\n");

  const userPrompt = JSON.stringify({
    mode: input.mode,
    targetRole: input.targetRole || "Not specified yet",
    jobDescription: input.jobDescription || "",
    existingResumeText: input.existingResumeText || "",
    currentDraft,
    conversationHistory: input.messages,
    instruction:
      input.mode === "import"
        ? "Parse existingResumeText completely, rewrite all bullets for ATS impact, populate every section of `resume`, compute `atsReport`, and set `isComplete: true`."
        : input.mode === "generate"
          ? "Using all details gathered so far in conversationHistory and currentDraft, finalize and polish the complete ATS `resume`, compute `atsReport`, and set `isComplete: true`."
          : "Update `resume` with any new details from the latest user message, advance to the next logical interview stage, and ask ONE clear focused question in `reply`.",
  });

  return callAiJson({
    systemPrompt,
    userPrompt,
    schema: resumeAgentTurnSchema,
  });
}
