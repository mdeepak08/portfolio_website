export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "email";
}

export interface ExperienceEntry {
  dateRange: string;
  role: string;
  company: string;
  location: string;
  highlight?: string;
  bullets: string[];
  tech: string[];
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  summary?: string;
  architecture?: string;
  impact?: string;
  status?: string;
  description: string[];
  tech: string[];
  links?: {
    github?: string;
    live?: string;
  };
  featured?: boolean;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}
