export type ProjectCategory = "SaaS / CRM" | "Web App" | "Personal";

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
  isPrivate?: boolean;
  isPlaceholder?: boolean;
  image?: string;
  imageAlt?: string;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  highlights: string[];
  challenge: string;
  solution: string;
  outcomes: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  location?: string;
  period: string;
  isCurrent?: boolean;
  project?: string;
  summary?: string;
  highlights: string[];
  stack: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  institutionUrl?: string;
  location?: string;
  period: string;
  status?: string;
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
  icon: "github" | "linkedin" | "mail";
}
