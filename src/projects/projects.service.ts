import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Project } from './entities/project.entity';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { QueryParamsDto, ProjectsResponseDto, ProjectResponseDto } from './dto/response.dto';

@Injectable()
export class ProjectsService {
  private projects: Project[] = [
    {
      id: 'project-001',
      title: 'E-commerce Platform',
      description: 'Plataforma completa de comercio electrónico con panel administrativo',
      longDescription:
        'Sistema completo de e-commerce desarrollado con tecnologías modernas, incluyendo gestión de productos, carrito de compras, procesamiento de pagos y panel de administración.',
      image: 'https://api.ejemplo.com/images/projects/ecommerce-thumb.jpg',
      images: {
        thumbnail: 'https://api.ejemplo.com/images/projects/ecommerce-thumb.jpg',
        featured: 'https://api.ejemplo.com/images/projects/ecommerce-featured.jpg',
        gallery: [
          'https://api.ejemplo.com/images/projects/ecommerce-1.jpg',
          'https://api.ejemplo.com/images/projects/ecommerce-2.jpg',
          'https://api.ejemplo.com/images/projects/ecommerce-3.jpg',
        ],
      },
      alt: 'Captura de pantalla de la plataforma de e-commerce mostrando la página principal',
      technologies: ['React', 'Node.js', 'PostgreSQL', 'Docker'],
      links: {
        demo: 'https://ecommerce-demo.ejemplo.com',
        repository: 'https://github.com/usuario/ecommerce-platform',
        case_study: 'https://blog.ejemplo.com/case-study/ecommerce',
      },
      status: 'completed',
      category: 'web-application',
      tags: ['e-commerce', 'full-stack', 'responsive', 'admin-panel'],
      featured: true,
      difficulty: 'advanced',
      duration: '3 months',
      client: {
        name: 'TechCorp Solutions',
        type: 'business',
        testimonial: 'Excelente trabajo, superó nuestras expectativas',
      },
      metrics: {
        performance_score: 95,
        lighthouse_score: 92,
        code_quality: 'A+',
        test_coverage: 85,
      },
      created_at: new Date('2024-01-15T10:30:00Z'),
      updated_at: new Date('2024-03-20T14:45:00Z'),
      published_at: new Date('2024-02-01T09:00:00Z'),
      sort_order: 1,
    },
    {
      id: 'project-002',
      title: 'Dashboard Analytics',
      description: 'Dashboard interactivo para análisis de datos en tiempo real',
      image: 'https://api.ejemplo.com/images/projects/dashboard-thumb.jpg',
      alt: 'Dashboard mostrando gráficos y métricas de analytics',
      technologies: ['Vue.js', 'Python', 'MongoDB', 'Redis'],
      links: {
        demo: 'https://dashboard-demo.ejemplo.com',
        repository: 'https://github.com/usuario/analytics-dashboard',
      },
      status: 'completed',
      category: 'web-application',
      tags: ['analytics', 'dashboard', 'real-time'],
      featured: false,
      difficulty: 'intermediate',
      duration: '2 months',
      created_at: new Date('2024-02-10T09:15:00Z'),
      updated_at: new Date('2024-04-05T16:30:00Z'),
      sort_order: 2,
    },
    {
      id: 'project-003',
      title: 'Mobile Banking App',
      description: 'Aplicación móvil para banca digital con autenticación biométrica',
      image: 'https://api.ejemplo.com/images/projects/mobile-banking-thumb.jpg',
      alt: 'Interfaz de la aplicación móvil de banca digital',
      technologies: ['React Native', 'Express.js', 'MySQL'],
      links: {
        repository: 'https://github.com/usuario/mobile-banking',
      },
      status: 'in-progress',
      category: 'mobile-app',
      tags: ['fintech', 'mobile', 'security'],
      featured: true,
      difficulty: 'advanced',
      duration: '4 months',
      created_at: new Date('2024-03-01T11:00:00Z'),
      updated_at: new Date('2024-10-28T14:20:00Z'),
      sort_order: 3,
    },
  ];

  findAll(query: QueryParamsDto = {}): ProjectsResponseDto {
    let filteredProjects = [...this.projects];

    // Aplicar filtros
    if (query.category) {
      filteredProjects = filteredProjects.filter((p) => p.category === query.category);
    }

    if (query.featured !== undefined) {
      filteredProjects = filteredProjects.filter((p) => p.featured === query.featured);
    }

    if (query.status) {
      filteredProjects = filteredProjects.filter((p) => p.status === query.status);
    }

    if (query.difficulty) {
      filteredProjects = filteredProjects.filter((p) => p.difficulty === query.difficulty);
    }

    if (query.technology) {
      const techs = query.technology.split(',');
      filteredProjects = filteredProjects.filter((p) => {
        const projectTechs = Array.isArray(p.technologies)
          ? p.technologies.map((t) => (typeof t === 'string' ? t : t.name))
          : [];
        return techs.some((tech) => projectTechs.includes(tech.trim()));
      });
    }

    if (query.search) {
      const searchTerm = query.search.toLowerCase();
      filteredProjects = filteredProjects.filter(
        (p) => p.title.toLowerCase().includes(searchTerm) || p.description.toLowerCase().includes(searchTerm),
      );
    }

    // Ordenar
    const sortField = query.sort || 'sort_order';
    const sortOrder = query.order || 'asc';

    filteredProjects.sort((a, b) => {
      let valueA: any;
      let valueB: any;

      // Acceso seguro a propiedades
      switch (sortField) {
        case 'created_at':
          valueA = a.created_at;
          valueB = b.created_at;
          break;
        case 'title':
          valueA = a.title;
          valueB = b.title;
          break;
        case 'difficulty':
          valueA = a.difficulty;
          valueB = b.difficulty;
          break;
        case 'sort_order':
        default:
          valueA = a.sort_order || 0;
          valueB = b.sort_order || 0;
          break;
      }

      if (valueA instanceof Date) valueA = valueA.getTime();
      if (valueB instanceof Date) valueB = valueB.getTime();

      if (sortOrder === 'desc') {
        return valueB > valueA ? 1 : -1;
      }
      return valueA > valueB ? 1 : -1;
    });

    // Paginación
    const page = query.page || 1;
    const limit = query.limit || 6;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedProjects = filteredProjects.slice(startIndex, endIndex);

    const totalPages = Math.ceil(filteredProjects.length / limit);

    return {
      success: true,
      data: {
        projects: paginatedProjects,
        pagination: {
          current_page: page,
          total_pages: totalPages,
          total_count: filteredProjects.length,
          per_page: limit,
          has_next: page < totalPages,
          has_previous: page > 1,
        },
        filters: {
          categories: [...new Set(this.projects.map((p) => p.category))],
          technologies: [
            ...new Set(
              this.projects.flatMap((p) => {
                return Array.isArray(p.technologies)
                  ? p.technologies.map((t) => (typeof t === 'string' ? t : t.name))
                  : [];
              }),
            ),
          ],
          difficulty_levels: ['beginner', 'intermediate', 'advanced'],
          statuses: ['completed', 'in-progress', 'planned'],
        },
      },
      meta: {
        timestamp: new Date().toISOString(),
        version: 'v1',
        cache_duration: 300,
      },
    };
  }

  findOne(id: string): ProjectResponseDto {
    const project = this.projects.find((p) => p.id === id);
    if (!project) {
      throw new NotFoundException(`Project with ID ${id} not found`);
    }

    // Buscar proyectos relacionados (misma categoría, excluyendo el actual)
    const relatedProjects = this.projects
      .filter((p) => p.category === project.category && p.id !== id)
      .slice(0, 3)
      .map((p) => ({
        id: p.id,
        title: p.title,
        image: p.image,
      }));

    return {
      success: true,
      data: {
        project,
        related_projects: relatedProjects,
      },
    };
  }

  create(createProjectDto: CreateProjectDto): Project {
    const newProject: Project = {
      id: randomUUID(),
      ...createProjectDto,
      links: createProjectDto.links || {},
      tags: createProjectDto.tags || [],
      status: createProjectDto.status || 'completed',
      featured: createProjectDto.featured || false,
      difficulty: createProjectDto.difficulty || 'intermediate',
      created_at: new Date(),
      updated_at: new Date(),
      sort_order: createProjectDto.sort_order || this.projects.length + 1,
    };

    this.projects.push(newProject);
    return newProject;
  }

  update(id: string, updateProjectDto: UpdateProjectDto): Project {
    const projectIndex = this.projects.findIndex((p) => p.id === id);
    if (projectIndex === -1) {
      throw new NotFoundException(`Project with ID ${id} not found`);
    }

    const updatedProject = {
      ...this.projects[projectIndex],
      ...updateProjectDto,
      updated_at: new Date(),
    };

    this.projects[projectIndex] = updatedProject;
    return updatedProject;
  }

  remove(id: string): void {
    const projectIndex = this.projects.findIndex((p) => p.id === id);
    if (projectIndex === -1) {
      throw new NotFoundException(`Project with ID ${id} not found`);
    }

    this.projects.splice(projectIndex, 1);
  }

  // Método para obtener todas las categorías disponibles
  getCategories(): string[] {
    return [...new Set(this.projects.map((p) => p.category))];
  }

  // Método para obtener todas las tecnologías disponibles
  getTechnologies() {
    const techSet = new Set();
    const techDetails = [];

    this.projects.forEach((project) => {
      if (Array.isArray(project.technologies)) {
        project.technologies.forEach((tech) => {
          if (typeof tech === 'object' && tech.name) {
            if (!techSet.has(tech.name)) {
              techSet.add(tech.name);
              techDetails.push({
                ...tech,
                project_count: this.projects.filter(
                  (p) =>
                    Array.isArray(p.technologies) &&
                    p.technologies.some((t) => (typeof t === 'string' ? t : t.name) === tech.name),
                ).length,
                featured: ['React', 'Node.js', 'Vue.js'].includes(tech.name),
              });
            }
          } else if (typeof tech === 'string') {
            if (!techSet.has(tech)) {
              techSet.add(tech);
              techDetails.push({
                id: tech.toLowerCase().replace(/\./g, ''),
                name: tech,
                category: 'other',
                color: '#666666',
                project_count: this.projects.filter(
                  (p) =>
                    Array.isArray(p.technologies) &&
                    p.technologies.some((t) => (typeof t === 'string' ? t : t.name) === tech),
                ).length,
                featured: false,
              });
            }
          }
        });
      }
    });

    return {
      success: true,
      data: {
        technologies: techDetails,
      },
    };
  }
}
