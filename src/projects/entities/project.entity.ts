// Interfaces según la especificación
export interface Technology {
  name: string;
  category: 'frontend' | 'backend' | 'database' | 'devops' | 'mobile' | 'other';
  color: string;
}

export interface ProjectImages {
  thumbnail: string;
  featured: string;
  gallery: string[];
}

export interface ProjectLinks {
  demo?: string;
  repository?: string;
  case_study?: string;
}

export interface ProjectClient {
  name: string;
  type: 'personal' | 'business' | 'freelance' | 'open-source';
  testimonial?: string;
}

export interface ProjectMetrics {
  performance_score?: number;
  lighthouse_score?: number;
  code_quality?: string;
  test_coverage?: number;
}

export class Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  image: string; // URL principal de imagen
  images?: ProjectImages;
  alt: string;
  technologies: Technology[] | string[]; // Compatible con ambos formatos
  links: ProjectLinks;
  status: 'completed' | 'in-progress' | 'planned';
  category: string;
  tags: string[];
  featured?: boolean;
  difficulty?: 'beginner' | 'intermediate' | 'advanced';
  duration?: string;
  client?: ProjectClient;
  metrics?: ProjectMetrics;
  created_at: Date;
  updated_at: Date;
  published_at?: Date;
  sort_order?: number;

  constructor(partial: Partial<Project>) {
    Object.assign(this, partial);
  }
}
