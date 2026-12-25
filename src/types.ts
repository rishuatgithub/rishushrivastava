export interface BlogArticle {
  id: string;
  title: string;
  url: string;
  publishDate: string;
  readingTime: string;
  category: string;
  summary: string;
  tags: string[];
  coverImage?: string;
}

export interface SkillItem {
  name: string;
  level?: number; // 0-100 percentage; not shown on the current page
  featured: boolean;
  frequency: string; // "Daily", "Frequent" or "expert level"
}

export interface SkillCategory {
  title: string;
  iconName: string;
  skills: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  team?: string;
  location: string;
  period: string;
  progression?: string; // earlier titles at the same employer
  bulletPoints: string[];
  technologies: string[];
  featuredProject?: {
    name: string;
    description: string;
  };
}

export interface OpenSourceProject {
  id: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  technologies: string[];
  licence: string;
  productUrl: string;
  codeUrl: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  credentialId?: string;
  color: string;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  company: string;
  message: string;
  category: "Hiring" | "Consulting" | "General";
  timestamp: string;
}
