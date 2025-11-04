export interface PaginationDto {
  current_page: number;
  total_pages: number;
  total_count: number;
  per_page: number;
  has_next: boolean;
  has_previous: boolean;
}

export interface FiltersDto {
  categories: string[];
  technologies: string[];
  difficulty_levels: string[];
  statuses: string[];
}

export interface MetaDto {
  timestamp: string;
  version: string;
  cache_duration: number;
}

export class ProjectsResponseDto {
  success: boolean;
  data: {
    projects: any[];
    pagination?: PaginationDto;
    filters?: FiltersDto;
  };
  meta: MetaDto;
}

export class ProjectResponseDto {
  success: boolean;
  data: {
    project: any;
    related_projects?: any[];
  };
  meta?: MetaDto;
}

export class QueryParamsDto {
  category?: string;
  technology?: string;
  featured?: boolean;
  status?: 'completed' | 'in-progress' | 'planned';
  difficulty?: 'beginner' | 'intermediate' | 'advanced';
  client_type?: string;
  sort?: 'created_at' | 'title' | 'difficulty' | 'sort_order';
  order?: 'asc' | 'desc';
  page?: number;
  limit?: number;
  search?: string;
  include_images?: boolean;
  include_metrics?: boolean;
}
