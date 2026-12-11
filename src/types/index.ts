export interface Project {
  id: string;
  title: string;
  category: string;
  technologies: string[];
  description: string;
  features: string[];
  githubUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
  imageSrc?: string;
  imageAlt?: string;
  visualType?: 'monsoon' | 'smartkhana';
  accentColor: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location?: string;
  type: 'Full-time' | 'Contract' | 'Internship' | 'Current';
  technologies: string[];
  responsibilities: string[];
  accentColor: string;
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: {
    name: string;
    iconName?: string;
    highlight?: boolean;
  }[];
}

export interface Achievement {
  title: string;
  role: string;
  description: string;
  metric?: string;
  icon: string;
}

export interface EducationInfo {
  institution: string;
  degree: string;
  period: string;
  location: string;
  score: string;
  highlights: string[];
}
