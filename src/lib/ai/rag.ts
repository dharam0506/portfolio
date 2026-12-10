export interface AtsRoleGuide {
  id: string;
  roleTitle: string;
  keywords: string[];
  bulletExamples: string[];
  skillCategoryHints: string[];
}

const ROLE_GUIDES: AtsRoleGuide[] = [
  {
    id: "ai-ml",
    roleTitle: "AI / ML Engineer",
    keywords: [
      "python",
      "pytorch",
      "tensorflow",
      "langchain",
      "rag",
      "llm",
      "transformers",
      "fastapi",
      "hugging face",
      "vector database",
      "fine-tuning",
      "nlp",
    ],
    bulletExamples: [
      "Engineered a retrieval-augmented generation (RAG) pipeline using Python, FastAPI, and vector embeddings to cut document lookup latency by 45%.",
      "Fine-tuned transformer-based classification models in PyTorch, improving F1-score from 0.78 to 0.91 across 15K+ test samples.",
    ],
    skillCategoryHints: [
      "Languages",
      "AI / ML & LLM Frameworks",
      "Backend & APIs",
      "Databases & Vector Stores",
      "Cloud & DevOps",
    ],
  },
  {
    id: "full-stack",
    roleTitle: "Full-Stack / Software Engineer",
    keywords: [
      "typescript",
      "javascript",
      "react",
      "next.js",
      "node.js",
      "postgresql",
      "rest api",
      "docker",
      "tailwind",
      "git",
      "ci/cd",
      "firebase",
    ],
    bulletExamples: [
      "Architected a full-stack web application in Next.js, TypeScript, and PostgreSQL serving 1,200+ monthly active users with 99.9% uptime.",
      "Reduced API p95 response time by 38% by introducing server-side caching, indexed queries, and Zod request validation.",
    ],
    skillCategoryHints: [
      "Languages",
      "Frontend",
      "Backend & Databases",
      "Cloud & DevOps",
      "Tools & Testing",
    ],
  },
  {
    id: "data-analytics",
    roleTitle: "Data Scientist / Data Analyst",
    keywords: [
      "python",
      "sql",
      "pandas",
      "numpy",
      "scikit-learn",
      "tableau",
      "power bi",
      "etl",
      "a/b testing",
      "statistics",
      "forecasting",
    ],
    bulletExamples: [
      "Built automated ETL pipelines in Python and SQL processing 500K+ daily records, cutting manual reporting time by 6 hours/week.",
      "Designed customer churn propensity models in scikit-learn and surfaced insights in Power BI, driving a 12% retention lift.",
    ],
    skillCategoryHints: [
      "Languages & Querying",
      "Data Science & ML",
      "Visualization & BI",
      "Data Engineering & Databases",
    ],
  },
];

const STOP_WORDS = new Set([
  "about",
  "above",
  "after",
  "again",
  "against",
  "all",
  "also",
  "and",
  "any",
  "are",
  "as",
  "at",
  "be",
  "because",
  "been",
  "before",
  "being",
  "below",
  "between",
  "both",
  "but",
  "by",
  "can",
  "could",
  "did",
  "do",
  "does",
  "doing",
  "down",
  "during",
  "each",
  "few",
  "for",
  "from",
  "further",
  "had",
  "has",
  "have",
  "having",
  "he",
  "her",
  "here",
  "hers",
  "herself",
  "him",
  "himself",
  "his",
  "how",
  "if",
  "in",
  "into",
  "is",
  "it",
  "its",
  "itself",
  "just",
  "me",
  "more",
  "most",
  "my",
  "myself",
  "no",
  "nor",
  "not",
  "now",
  "of",
  "off",
  "on",
  "once",
  "only",
  "or",
  "other",
  "our",
  "ours",
  "out",
  "over",
  "own",
  "same",
  "she",
  "should",
  "so",
  "some",
  "such",
  "than",
  "that",
  "the",
  "their",
  "theirs",
  "them",
  "themselves",
  "then",
  "there",
  "these",
  "they",
  "this",
  "those",
  "through",
  "to",
  "too",
  "under",
  "until",
  "up",
  "very",
  "was",
  "we",
  "were",
  "what",
  "when",
  "where",
  "which",
  "while",
  "who",
  "whom",
  "why",
  "will",
  "with",
  "you",
  "your",
  "yours",
  "experience",
  "years",
  "required",
  "preferred",
  "strong",
  "ability",
  "work",
  "team",
  "role",
  "responsibilities",
  "requirements",
  "candidate",
  "looking",
  "build",
  "using",
]);

export const ATS_FORMATTING_RULES = [
  "Use strong action verbs (Engineered, Architected, Automated, Reduced, Optimized, Deployed) at the start of every bullet.",
  "Follow the formula: Action Verb + What You Built + Tech/Method + Measurable Impact.",
  "Never invent companies, degrees, certifications, or fake metrics the user did not provide.",
  "Keep each bullet concise (1-2 lines, 12-26 words) and free of first-person pronouns (no 'I', 'my', 'we').",
  "Group technical skills into 3-5 clean categories matching the target role.",
];

export function extractJdKeywords(jobDescription: string, limit = 16): string[] {
  const cleaned = jobDescription.trim();
  if (!cleaned) return [];

  const counts = new Map<string, number>();
  const tokens = cleaned.match(/[A-Za-z][A-Za-z0-9.+#/-]{1,28}/g) ?? [];

  for (const rawToken of tokens) {
    const token = rawToken.replace(/[.,;:!?]+$/, "");
    const lower = token.toLowerCase();
    if (lower.length < 2 || STOP_WORDS.has(lower)) continue;
    counts.set(token, (counts.get(token) ?? 0) + 1);
  }

  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([token]) => token);
}

export function retrieveAtsContext(
  targetRole: string,
  jobDescription = ""
): {
  roleGuide: AtsRoleGuide;
  jdKeywords: string[];
  formattingRules: string[];
} {
  const query = `${targetRole} ${jobDescription}`.toLowerCase();

  let bestGuide = ROLE_GUIDES[1]!; // Default to Full-Stack / Software Engineer
  let bestScore = -1;

  for (const guide of ROLE_GUIDES) {
    let score = 0;
    if (query.includes(guide.roleTitle.toLowerCase())) {
      score += 5;
    }
    for (const kw of guide.keywords) {
      if (query.includes(kw)) score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      bestGuide = guide;
    }
  }

  return {
    roleGuide: bestGuide,
    jdKeywords: extractJdKeywords(jobDescription),
    formattingRules: ATS_FORMATTING_RULES,
  };
}
