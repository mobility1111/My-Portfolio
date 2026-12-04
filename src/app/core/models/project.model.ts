export interface ProjectGalleryGroup {
  title: string;
  orientation: 'landscape' | 'portrait';
  images: string[];
}

export interface Project {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  technologies: string[];
  image?: string; // optional: projects without screenshots show a styled placeholder
  galleryImages?: string[];
  gallery?: ProjectGalleryGroup[]; // grouped screenshots (web / mobile) on the case-study page
  orientation?: 'landscape' | 'portrait';
  featured: boolean;
  status?: 'in-development' | 'active';
  filterTags: string[];
  caseStudyRoute: string;
  githubUrl?: string;
  liveUrl?: string;
  notice?: string;
  problem?: string;
  solution?: string;
  keyFeatures?: string[];
  architectureSteps?: string[];
  challenges?: { title: string; description: string }[];
}