# API de Proyectos - Especificación Técnica

## 📊 **Endpoint Principal**
```
GET /api/projects
```

## 🗂️ **Estructura JSON de Respuesta**
```json
{
  "success": true,
  "data": {
    "projects": [
      {
        "id": "project-001",
        "title": "E-commerce Platform",
        "description": "Plataforma completa de comercio electrónico con panel administrativo",
        "longDescription": "Sistema completo de e-commerce desarrollado con tecnologías modernas, incluyendo gestión de productos, carrito de compras, procesamiento de pagos y panel de administración.",
        "image": "https://api.ejemplo.com/images/projects/ecommerce-thumb.jpg",
        "images": {
          "thumbnail": "https://api.ejemplo.com/images/projects/ecommerce-thumb.jpg",
          "featured": "https://api.ejemplo.com/images/projects/ecommerce-featured.jpg",
          "gallery": [
            "https://api.ejemplo.com/images/projects/ecommerce-1.jpg",
            "https://api.ejemplo.com/images/projects/ecommerce-2.jpg",
            "https://api.ejemplo.com/images/projects/ecommerce-3.jpg"
          ]
        },
        "alt": "Captura de pantalla de la plataforma de e-commerce mostrando la página principal",
        "technologies": [
          {
            "name": "React",
            "category": "frontend",
            "color": "#61DAFB"
          },
          {
            "name": "Node.js",
            "category": "backend",
            "color": "#339933"
          },
          {
            "name": "PostgreSQL",
            "category": "database",
            "color": "#336791"
          },
          {
            "name": "Docker",
            "category": "devops",
            "color": "#2496ED"
          }
        ],
        "links": {
          "demo": "https://ecommerce-demo.ejemplo.com",
          "repository": "https://github.com/usuario/ecommerce-platform",
          "case_study": "https://blog.ejemplo.com/case-study/ecommerce"
        },
        "status": "completed",
        "category": "web-application",
        "tags": ["e-commerce", "full-stack", "responsive", "admin-panel"],
        "featured": true,
        "difficulty": "advanced",
        "duration": "3 months",
        "client": {
          "name": "TechCorp Solutions",
          "type": "business",
          "testimonial": "Excelente trabajo, superó nuestras expectativas"
        },
        "metrics": {
          "performance_score": 95,
          "lighthouse_score": 92,
          "code_quality": "A+",
          "test_coverage": 85
        },
        "created_at": "2024-01-15T10:30:00Z",
        "updated_at": "2024-03-20T14:45:00Z",
        "published_at": "2024-02-01T09:00:00Z",
        "sort_order": 1
      }
    ],
    "pagination": {
      "current_page": 1,
      "total_pages": 3,
      "total_count": 12,
      "per_page": 6,
      "has_next": true,
      "has_previous": false
    },
    "filters": {
      "categories": ["web-application", "mobile-app", "api", "landing-page"],
      "technologies": ["React", "Vue", "Node.js", "Python", "PostgreSQL"],
      "difficulty_levels": ["beginner", "intermediate", "advanced"],
      "statuses": ["completed", "in-progress", "planned"]
    }
  },
  "meta": {
    "timestamp": "2024-11-03T18:45:30Z",
    "version": "v1",
    "cache_duration": 300
  }
}
```

## 🔍 **Endpoints Adicionales**

### Proyecto Individual
```
GET /api/projects/{id}
```
```json
{
  "success": true,
  "data": {
    "project": { /* objeto completo del proyecto */ },
    "related_projects": [
      {
        "id": "project-002",
        "title": "Dashboard Analytics",
        "image": "https://api.ejemplo.com/images/projects/dashboard-thumb.jpg"
      }
    ]
  }
}
```

### Filtros y Búsqueda
```
GET /api/projects?category=web-application&tech=React&featured=true&limit=3
```

### Proyectos por Categoría
```
GET /api/projects/categories/{category}
```

### Tecnologías Disponibles
```
GET /api/technologies
```
```json
{
  "success": true,
  "data": {
    "technologies": [
      {
        "id": "react",
        "name": "React",
        "category": "frontend",
        "color": "#61DAFB",
        "icon": "https://api.ejemplo.com/icons/react.svg",
        "project_count": 8,
        "featured": true
      }
    ]
  }
}
```

## ⚙️ **Parámetros de Query Disponibles**
```
GET /api/projects?
  category=web-application        // Filtrar por categoría
  &technology=React,Node.js       // Tecnologías (comma-separated)
  &featured=true                  // Solo destacados
  &status=completed              // Estado del proyecto  
  &difficulty=advanced           // Nivel de dificultad
  &client_type=business          // Tipo de cliente
  &sort=created_at               // Ordenar por (created_at, title, difficulty)
  &order=desc                    // Orden (asc, desc)
  &page=1                        // Página
  &limit=6                       // Proyectos por página
  &search=ecommerce              // Búsqueda en título/descripción
  &include_images=true           // Incluir galería completa
  &include_metrics=true          // Incluir métricas de performance
```

## 🚀 **Endpoints para Admin (CRUD)**
```
POST   /api/admin/projects              // Crear proyecto
PUT    /api/admin/projects/{id}         // Actualizar proyecto
DELETE /api/admin/projects/{id}         // Eliminar proyecto
POST   /api/admin/projects/{id}/images  // Subir imágenes
PUT    /api/admin/projects/{id}/status  // Cambiar estado
PUT    /api/admin/projects/reorder      // Reordenar proyectos
```

## 📝 **Modelo de Datos Mínimo para tu Frontend Actual**
```json
{
  "projects": [
    {
      "id": "string",           // ✅ Ya lo usas
      "title": "string",        // ✅ Ya lo usas  
      "description": "string",  // ✅ Ya lo usas
      "image": "string",        // ✅ Ya lo usas
      "alt": "string",          // ✅ Ya lo usas
      "technologies": ["string"], // ✅ Ya lo usas (array simple)
      "demoUrl": "string",      // ✅ Ya lo usas (opcional)
      "repoUrl": "string"       // ✅ Ya lo usas (opcional)
    }
  ]
}
```

## 🔧 **Migración Gradual**
Tu código actual espera esta estructura simple, así que puedes:

1. **Fase 1**: API que devuelve exactamente tu formato actual
2. **Fase 2**: Agregar campos opcionales (featured, category, etc.)
3. **Fase 3**: Implementar filtros y paginación
4. **Fase 4**: Agregar métricas y datos avanzados

## 🛡️ **Headers de Respuesta Recomendados**
```
Content-Type: application/json
Cache-Control: public, max-age=300
ETag: "version-hash"
X-RateLimit-Remaining: 99
X-Total-Count: 12
X-Page-Count: 3
```

## ⚡ **Códigos de Estado HTTP**
- `200` - Proyectos encontrados
- `404` - Proyecto no encontrado  
- `429` - Rate limit excedido
- `500` - Error interno del servidor

## 🔄 **Ejemplo de Implementación en el Frontend**

### Función para obtener proyectos
```javascript
async function fetchProjects(params = {}) {
  try {
    const queryString = new URLSearchParams(params).toString();
    const response = await fetch(`/api/projects?${queryString}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    if (!data.success) {
      throw new Error('API returned error');
    }
    
    return data.data.projects;
  } catch (error) {
    console.error('Error fetching projects:', error);
    return [];
  }
}

// Uso en tu componente actual
const projects = await fetchProjects({
  featured: true,
  limit: 6,
  status: 'completed'
});
```

### Adaptador para mantener compatibilidad
```javascript
function adaptProjectData(apiProjects) {
  return apiProjects.map(project => ({
    id: project.id,
    title: project.title,
    description: project.description,
    image: project.image || project.images?.thumbnail,
    alt: project.alt,
    technologies: Array.isArray(project.technologies) 
      ? project.technologies.map(t => typeof t === 'string' ? t : t.name)
      : project.technologies,
    demoUrl: project.links?.demo,
    repoUrl: project.links?.repository
  }));
}
```

## 🎯 **Consideraciones de Performance**

### Caching
- **Cliente**: Cache en localStorage/sessionStorage
- **CDN**: Cache de imágenes y respuestas GET
- **Servidor**: Cache de Redis para consultas frecuentes

### Optimizaciones
- **Lazy loading**: Cargar imágenes bajo demanda
- **Paginación**: No cargar todos los proyectos de una vez
- **Compression**: Gzip/Brotli en respuestas
- **Image optimization**: WebP, diferentes tamaños

### Rate Limiting
```
100 requests per minute per IP
1000 requests per hour per API key
```

## 🔐 **Autenticación (para endpoints admin)**
```
Authorization: Bearer {jwt_token}
X-API-Key: {api_key}
```

## 📊 **Monitoreo y Analytics**
- Response times
- Error rates por endpoint
- Requests por cliente
- Proyectos más populares
- Tecnologías más buscadas

---

**Nota**: Esta especificación está diseñada para ser compatible con tu frontend actual y permitir expansión futura sin breaking changes.