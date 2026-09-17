export interface Project {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  technologies: string[];
  image: string;
  galleryImages?: string[];
  orientation?: 'landscape' | 'portrait';
  featured: boolean;
  status?: 'in-development' | 'active';
  filterTags: string[];
  caseStudyRoute: string;
  githubUrl?: string;
  liveUrl?: string;
  problem?: string;
  solution?: string;
  keyFeatures?: string[];
  architectureSteps?: string[];
  challenges?: { title: string; description: string }[];
}