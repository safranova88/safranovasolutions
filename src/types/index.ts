export interface Course {
  id: string;
  slug: string;
  title: string;
  category: 'mep' | 'it' | 'product-based';
  categoryLabel: string;
  subCategory?: 'mechanical' | 'electrical' | 'plumbing';
  subCategoryLabel?: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  duration: string;
  mode: string;
  eligibility: string;
  softwareUsed: string[];
  learningOutcomes: string[];
  syllabus: {
    moduleTitle: string;
    topics: string[];
  }[];
  featured?: boolean;
}

export interface Service {
  id: string;
  slug: string;
  title: string;
  category: 'bim' | 'mep' | 'cad' | 'solidworks' | 'it';
  categoryLabel: string;
  subCategory?: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  image: string;
  capabilities: string[];
  deliverables: string[];
  workflow: {
    step: string;
    title: string;
    description: string;
  }[];
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  client?: string;
  location?: string;
  disciplines: string[];
  shortDescription: string;
  fullDescription: string;
  scopeOfWork: string[];
  image: string;
  additionalImages?: string[];
  deliverables?: string[];
}

export interface TeamMember {
  id: string;
  slug: string;
  name: string;
  designation: string;
  department: string;
  specialization: string;
  category: 'team' | 'faculty' | 'management';
  bio: string;
  image: string;
  qualifications: string[];
  experienceYears: number;
  expertise: string[];
}

export interface Job {
  id: string;
  slug: string;
  title: string;
  department: string;
  location: string;
  employmentType: string;
  experienceLevel: string;
  shortDescription: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  skills: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: string;
  publishedDate: string;
  readTime: string;
  author: {
    name: string;
    role: string;
  };
  image: string;
  summary: string;
  content: string[];
  tags: string[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'mep-courses' | 'it-courses' | 'product-courses' | 'engineering-services' | 'admissions' | 'career';
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'BIM Projects' | 'MEP Coordination' | 'HVAC' | 'Electrical Drawings' | 'Plumbing and Drainage' | 'CAD Drafting' | 'Product Design' | 'Training Activities';
  image: string;
  description: string;
}
