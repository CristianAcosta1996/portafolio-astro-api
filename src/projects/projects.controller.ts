import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiBody,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiOkResponse,
  ApiBearerAuth,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ProjectsService } from './projects.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { QueryParamsDto } from './dto/response.dto';

@ApiTags('projects')
@Controller('api/projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Get()
  @ApiOperation({ summary: 'Obtener todos los proyectos con filtros y paginación' })
  @ApiOkResponse({ description: 'Lista de proyectos obtenida exitosamente' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Número de página' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Proyectos por página' })
  @ApiQuery({ name: 'category', required: false, type: String, description: 'Filtrar por categoría' })
  @ApiQuery({ name: 'technologies', required: false, type: String, description: 'Tecnologías separadas por coma' })
  @ApiQuery({ name: 'featured', required: false, type: Boolean, description: 'Solo proyectos destacados' })
  @ApiQuery({ name: 'search', required: false, type: String, description: 'Buscar en título y descripción' })
  findAll(@Query() query: QueryParamsDto) {
    // Convertir string a boolean para featured
    if (query.featured !== undefined) {
      query.featured = String(query.featured) === 'true';
    }

    // Convertir strings a números para paginación
    if (query.page) {
      query.page = Number(query.page);
    }
    if (query.limit) {
      query.limit = Number(query.limit);
    }

    return this.projectsService.findAll(query);
  }

  @Get('categories/:category')
  findByCategory(@Param('category') category: string, @Query() query: QueryParamsDto) {
    return this.projectsService.findAll({ ...query, category });
  }

  @Get('categories')
  getCategories() {
    const categories = this.projectsService.getCategories();
    return {
      success: true,
      data: {
        categories: categories.map((cat) => ({
          id: cat,
          name: cat.charAt(0).toUpperCase() + cat.slice(1).replace('-', ' '),
          project_count: this.projectsService.findAll({ category: cat }).data.projects.length,
        })),
      },
    };
  }

  @Get('technologies')
  getTechnologies() {
    return this.projectsService.getTechnologies();
  }

  @Get('featured/list')
  getFeatured(@Query() query: QueryParamsDto) {
    return this.projectsService.findAll({ ...query, featured: true });
  }

  @Get('search/:term')
  search(@Param('term') term: string, @Query() query: QueryParamsDto) {
    return this.projectsService.findAll({ ...query, search: term });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un proyecto específico por ID' })
  @ApiParam({ name: 'id', description: 'ID del proyecto' })
  @ApiOkResponse({ description: 'Proyecto encontrado exitosamente' })
  findOne(@Param('id') id: string) {
    return this.projectsService.findOne(id);
  }

  // Endpoints de administración - PROTEGIDOS CON JWT
  @Post('admin/projects')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.CREATED)
  @ApiTags('admin')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({
    summary: 'Crear un nuevo proyecto',
    description: '🔒 Requiere autenticación JWT. Usar /api/auth/login primero.',
  })
  @ApiCreatedResponse({ description: 'Proyecto creado exitosamente' })
  @ApiUnauthorizedResponse({ description: 'Token JWT requerido o inválido' })
  @ApiBody({ type: CreateProjectDto, description: 'Datos del proyecto a crear' })
  @Throttle({ default: { limit: 5, ttl: 60000 } }) // Máximo 5 creaciones por minuto
  create(@Body() createProjectDto: CreateProjectDto) {
    const project = this.projectsService.create(createProjectDto);
    return {
      success: true,
      data: {
        project,
      },
      message: 'Project created successfully',
    };
  }

  @Patch('admin/projects/:id')
  @UseGuards(JwtAuthGuard)
  @ApiTags('admin')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({
    summary: 'Actualizar un proyecto existente',
    description: '🔒 Requiere autenticación JWT.',
  })
  @ApiParam({ name: 'id', description: 'ID del proyecto a actualizar' })
  @ApiOkResponse({ description: 'Proyecto actualizado exitosamente' })
  @ApiUnauthorizedResponse({ description: 'Token JWT requerido o inválido' })
  @ApiBody({ type: UpdateProjectDto, description: 'Datos del proyecto a actualizar' })
  @Throttle({ default: { limit: 10, ttl: 60000 } }) // Máximo 10 actualizaciones por minuto
  update(@Param('id') id: string, @Body() updateProjectDto: UpdateProjectDto) {
    const project = this.projectsService.update(id, updateProjectDto);
    return {
      success: true,
      data: {
        project,
      },
      message: 'Project updated successfully',
    };
  }

  @Delete('admin/projects/:id')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiTags('admin')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({
    summary: 'Eliminar un proyecto',
    description: '🔒 Requiere autenticación JWT. ⚠️ Acción irreversible.',
  })
  @ApiParam({ name: 'id', description: 'ID del proyecto a eliminar' })
  @ApiNoContentResponse({ description: 'Proyecto eliminado exitosamente' })
  @ApiUnauthorizedResponse({ description: 'Token JWT requerido o inválido' })
  @Throttle({ default: { limit: 3, ttl: 60000 } }) // Máximo 3 eliminaciones por minuto
  remove(@Param('id') id: string) {
    this.projectsService.remove(id);
  }
}
