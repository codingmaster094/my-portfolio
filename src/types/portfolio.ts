export type ProjectCategory = "all" | "fullstack" | "shopify";

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  role: string;
  category: "fullstack" | "shopify";
  liveUrl: string;
  image: string;
  techStack: string[];
  summary: string;
  highlights: {
    label: string;
    detail: string;
  }[];
  metrics: {
    label: string;
    value: string;
  }[];
}

export interface RadarSkillMetric {
  axis: string;
  shortLabel: string;
  score: number;
  fullMark: number;
}

export interface StackFocusMetric {
  name: string;
  proficiency: number;
  years: string;
  focus: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  accent: "indigo" | "emerald";
  skills: string[];
}

export interface SkillsApiResponse {
  radar: RadarSkillMetric[];
  stackFocus: StackFocusMetric[];
  categories: SkillCategory[];
}

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactApiResponse {
  success: boolean;
  message: string;
  storedInDb?: boolean;
  emailSent?: boolean;
  submissionId?: string;
}
