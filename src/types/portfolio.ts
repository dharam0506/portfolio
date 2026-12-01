export interface ProfileLink {
  label: string;
  handle: string;
  href: string;
}

export interface ProfileInfo {
  name: string;
  roleTitle: string;
  location: string;
  email: string;
  phone: string;
  phoneHref: string;
  summary?: string;
  links: {
    linkedin: ProfileLink;
    github: ProfileLink;
  };
}

export interface SkillCategory {
  id: string;
  category: string;
  items: string[];
}

export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  dates: string;
  location: string;
  grade?: string;
}

export interface ResearchPublication {
  title: string;
  venue: string;
  confirmationId: string;
  url: string;
  relatedProjectSlug?: string;
  summary?: string;
}

export interface CertificationEntry {
  id: string;
  title: string;
  topics: string[];
  url: string;
  issuer?: string;
  issuedDate?: string;
}

export interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  dates: string;
  mode: string;
  proofUrl: string;
  proofLabel: string;
  highlights: string[];
}

export type ProjectCategory = "ai-agents" | "full-stack" | "deep-learning";

export interface ProjectEntry {
  slug: string;
  title: string;
  shortTitle: string;
  date: string;
  category: ProjectCategory;
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  paperUrl?: string;
  summary: string;
  highlights: string[];
  metrics: string[];
}
