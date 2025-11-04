import {
  IsString,
  IsNotEmpty,
  IsArray,
  IsOptional,
  IsBoolean,
  MaxLength,
  IsEnum,
  IsObject,
  IsNumber,
  Min,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ProjectImages, ProjectLinks, ProjectClient, ProjectMetrics } from '../entities/project.entity';

export class CreateProjectDto {
  @ApiProperty({
    description: 'Título del proyecto',
    example: 'E-commerce Platform',
    maxLength: 100,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  title: string;

  @ApiProperty({
    description: 'Descripción breve del proyecto',
    example: 'Plataforma completa de comercio electrónico con React y Node.js',
    maxLength: 1000,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(1000)
  description: string;

  @ApiPropertyOptional({
    description: 'Descripción detallada del proyecto',
    example: 'Este proyecto incluye sistema de pagos, gestión de inventario...',
    maxLength: 2000,
  })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  longDescription?: string;

  @ApiProperty({
    description: 'URL de la imagen principal del proyecto',
    example: 'https://example.com/project-image.jpg',
  })
  @IsString()
  @IsNotEmpty()
  image: string; // URL principal de imagen

  @ApiPropertyOptional({
    description: 'Objeto con URLs de imágenes adicionales',
    example: {
      thumbnail: 'https://example.com/thumb.jpg',
      gallery: ['https://example.com/img1.jpg', 'https://example.com/img2.jpg'],
    },
  })
  @IsOptional()
  @IsObject()
  images?: ProjectImages;

  @IsString()
  @IsNotEmpty()
  alt: string;

  @ApiProperty({
    description: 'Array de tecnologías utilizadas en el proyecto',
    example: ['React', 'Node.js', 'MongoDB', 'TypeScript'],
    type: [String],
  })
  @IsArray()
  @IsString({ each: true })
  technologies: string[]; // Simplificado a solo strings por compatibilidad

  @ApiPropertyOptional({
    description: 'Enlaces relacionados con el proyecto',
    example: {
      github: 'https://github.com/usuario/proyecto',
      live: 'https://miproyecto.com',
      demo: 'https://demo.miproyecto.com',
    },
  })
  @IsOptional()
  @IsObject()
  links?: ProjectLinks;

  @ApiPropertyOptional({
    description: 'Estado actual del proyecto',
    enum: ['completed', 'in-progress', 'planned'],
    example: 'completed',
  })
  @IsOptional()
  @IsEnum(['completed', 'in-progress', 'planned'])
  status?: 'completed' | 'in-progress' | 'planned' = 'completed';

  @ApiProperty({
    description: 'Categoría del proyecto',
    example: 'web-development',
  })
  @IsString()
  @IsNotEmpty()
  category: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[] = [];

  @ApiPropertyOptional({
    description: 'Si el proyecto debe aparecer como destacado',
    example: true,
    default: false,
  })
  @IsOptional()
  @IsBoolean()
  featured?: boolean = false;

  @IsOptional()
  @IsEnum(['beginner', 'intermediate', 'advanced'])
  difficulty?: 'beginner' | 'intermediate' | 'advanced' = 'intermediate';

  @IsOptional()
  @IsString()
  duration?: string;

  @IsOptional()
  @IsObject()
  client?: ProjectClient;

  @IsOptional()
  @IsObject()
  metrics?: ProjectMetrics;

  @IsOptional()
  @IsNumber()
  @Min(0)
  sort_order?: number = 0;
}
