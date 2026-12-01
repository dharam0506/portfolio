import type { SkillCategory } from "@/types/portfolio";

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    category: "Languages",
    items: ["Python", "JavaScript/TypeScript", "SQL", "C++", "PHP", "R"],
  },
  {
    id: "backend-apis",
    category: "Backend & APIs",
    items: ["FastAPI", "Node.js", "REST APIs", "JWT Auth"],
  },
  {
    id: "frontend",
    category: "Frontend",
    items: ["React", "TailwindCSS", "HTML/CSS"],
  },
  {
    id: "ai-llm",
    category: "AI/LLM Engineering",
    items: [
      "LangChain",
      "OpenAI API",
      "Prompt Engineering",
      "RAG/LLM Workflows",
      "n8n",
    ],
  },
  {
    id: "databases",
    category: "Databases",
    items: ["MongoDB", "PostgreSQL", "MySQL"],
  },
  {
    id: "cloud-devops",
    category: "Cloud & DevOps",
    items: ["Docker", "AWS (EC2, S3)", "Jenkins", "Linux", "Git"],
  },
  {
    id: "data-analytics",
    category: "Data & Analytics",
    items: ["Pandas", "NumPy", "Power BI"],
  },
  {
    id: "tooling",
    category: "Tooling",
    items: ["Postman", "Jira", "LaTeX", "Visual Studio"],
  },
];
