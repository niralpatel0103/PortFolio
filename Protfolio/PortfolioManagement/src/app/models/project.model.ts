export interface Project {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  tags: string[];
  icon: string; // SVG path
  isFeatured: boolean;
  githubLink?: string;
  demoLink?: string;
  color?: string;
  images: string[];
  features: string[];
  scope: string;
  role?: string;
  timeline?: string;
}
