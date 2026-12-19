export type ProjectCategory = "Full-Stack" | "Backend" | "Open Source";

export type ProjectPreviewVariant = "dashboard" | "terminal" | "api" | "realtime";

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  year: string;
  role: string;
  timeline: string;
  featured: boolean;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  previewVariant: ProjectPreviewVariant;
  metrics: { label: string; value: string }[];
  challenge: string;
  solution: string;
  architecture: string[];
  outcomes: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  period: string;
  type: "Work" | "Education";
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface SkillGroup {
  category: string;
  description: string;
  items: string[];
}

export interface SocialLink {
  name: string;
  href: string;
  handle: string;
  icon: "github" | "linkedin" | "twitter" | "mail";
}
