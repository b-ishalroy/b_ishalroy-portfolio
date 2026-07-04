export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  image: string;
  techTags: string[];
  buttonText: string;
  buttonLink: string;
  category: 'web' | 'design' | 'social';
  gradient: string;
  glowColor: string;
  features: string[];
}

export interface Skill {
  name: string;
  category: 'Frontend' | 'Backend' | 'Design' | 'Tools';
  level: number; // 0-100
  icon: string;
  description: string;
  projectExample: string;
}

export interface Service {
  id: string;
  title: string;
  icon: string;
  description: string;
  bullets: string[];
  bgGradient: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  metric?: string;
}
