export interface Person {
  name: string;
  title: string;
  bio: string;
  email: string;
  phone: string;
  location: string;
  education: Education[];
  socials: Social[];
}

export interface Education {
  period: string;
  school: string;
  major: string;
}

export interface Social {
  name: string;
  url: string;
  icon: string;
}

export interface Project {
  id: string;
  title: string;
  category: 'ai' | 'frontend' | 'backend' | 'desktop';
  description: string;
  details: string;
  techStack: string[];
  highlights: string[];
  link?: string;
}

export interface Skill {
  name: string;
  level: number;
  category: 'language' | 'frontend' | 'backend' | 'ai' | 'database' | 'devops';
}

export interface Award {
  year: number;
  title: string;
  description?: string;
}
