export interface ProjectCodeLink {
  label: string;
  url: string;
}

export interface Project {
  id?: number;
  title: string;
  stack: string[];
  description: string;
  features: string[];
  imageUrl: string;
  sortOrder?: number;
  createdAt?: string;
  updatedAt?: string;
  links: {
    code?: ProjectCodeLink[];
    live?: string;
  };
}

export interface SkillGroup {
  category: string;
  skills: string[];
  icon: string;
}

export interface NavItem {
  label: string;
  href: string;
}
