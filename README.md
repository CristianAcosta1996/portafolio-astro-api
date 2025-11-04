# 🚀 Portfolio Backend API

Una **API REST completa** desarrollada con **NestJS** para gestionar proyectos de un portfolio personal. Incluye funcionalidades de búsqueda, filtrado, paginación y administración CRUD.

## 🌟 Características

- ✅ **API REST completa** con endpoints para proyectos
- ✅ **Documentación Swagger/OpenAPI** interactiva
- ✅ **Búsqueda y filtrado** por categorías, tecnologías, estado
- ✅ **Paginación** integrada con metadatos
- ✅ **Validación de datos** con class-validator
- ✅ **CORS configurado** para frontend
- ✅ **Arquitectura modular** con NestJS
- ✅ **TypeScript** para desarrollo type-safe
- ✅ **Endpoints de administración** para CRUD completo

## 🛠️ Tecnologías

- **[NestJS](https://nestjs.com/)** - Framework de Node.js
- **[TypeScript](https://www.typescriptlang.org/)** - Lenguaje de programación
- **[Swagger/OpenAPI](https://swagger.io/)** - Documentación automática de API
- **[Class Validator](https://github.com/typestack/class-validator)** - Validación de DTOs
- **[Class Transformer](https://github.com/typestack/class-transformer)** - Transformación de objetos

## ⚡ Instalación y Configuración

### Prerrequisitos

- Node.js >= 16
- Yarn o npm

### 1. Clonar e instalar dependencias

```bash
# Clonar repositorio
git clone <tu-repositorio>
cd backend-portfolio-api

# Instalar dependencias
yarn install
```

### 2. Ejecutar en desarrollo

```bash
# Modo desarrollo con hot reload
yarn start:dev

# Modo producción
yarn build
yarn start:prod
```

### 3. Verificar funcionamiento

La API estará disponible en: **http://localhost:3000**

Prueba el endpoint de salud:

```bash
curl http://localhost:3000
```

## � **Documentación Swagger**

### **🎯 Acceso a la Documentación Interactiva**

Una vez que el servidor esté ejecutándose, puedes acceder a la documentación completa de Swagger en:

```
📖 http://localhost:3000/api/docs
```

### **✨ Características de Swagger:**

- **🔍 Exploración interactiva** de todos los endpoints
- **📝 Documentación automática** de DTOs y respuestas
- **🧪 Pruebas en vivo** directamente desde la interfaz
- **📊 Esquemas de datos** detallados
- **🏷️ Organización por tags** (projects, admin)
- **📋 Ejemplos** de requests y responses

### **🚀 Cómo usar Swagger:**

1. Ve a `http://localhost:3000/api/docs`
2. Explora los endpoints organizados por categorías
3. Haz clic en cualquier endpoint para ver detalles
4. Usa el botón **"Try it out"** para probar la API
5. Revisa los esquemas de datos en la sección **"Schemas"**

## �📡 API Documentation

### Base URL

```
http://localhost:3000/api/projects
```

---

## 🔍 **ENDPOINTS DE CONSULTA**

### 1. 📊 **Listar todos los proyectos**

```http
GET /api/projects
```

**Query Parameters:**

| Parámetro      | Tipo    | Descripción                      | Default    |
| -------------- | ------- | -------------------------------- | ---------- |
| `page`         | number  | Número de página                 | 1          |
| `limit`        | number  | Proyectos por página             | 10         |
| `category`     | string  | Filtrar por categoría            | -          |
| `technologies` | string  | Tecnologías (separadas por coma) | -          |
| `featured`     | boolean | Solo proyectos destacados        | false      |
| `search`       | string  | Buscar en título/descripción     | -          |
| `sort_by`      | string  | Campo para ordenar               | created_at |
| `sort_order`   | string  | asc o desc                       | desc       |

**Ejemplo:**

```bash
curl "http://localhost:3000/api/projects?page=1&limit=5&featured=true&technologies=React,TypeScript"
```

**Respuesta:**

```json
{
  "success": true,
  "data": {
    "projects": [
      {
        "id": "uuid-1",
        "title": "E-commerce Platform",
        "description": "Plataforma completa de comercio electrónico",
        "technologies": ["React", "Node.js", "MongoDB"],
        "category": "web-development",
        "featured": true,
        "status": "completed",
        "links": {
          "github": "https://github.com/usuario/ecommerce",
          "live": "https://ecommerce-demo.com"
        },
        "images": {
          "thumbnail": "thumbnail.jpg",
          "gallery": ["img1.jpg", "img2.jpg"]
        },
        "tags": ["responsive", "api", "payment"],
        "created_at": "2024-01-15"
      }
    ],
    "pagination": {
      "current_page": 1,
      "total_pages": 3,
      "total_count": 25,
      "has_next": true,
      "has_previous": false
    }
  }
}
```

### 2. 🗂️ **Proyectos por categoría**

```http
GET /api/projects/categories/{category}
```

**Ejemplo:**

```bash
curl "http://localhost:3000/api/projects/categories/web-development?limit=3"
```

### 3. 📂 **Lista de categorías**

```http
GET /api/projects/categories
```

**Respuesta:**

```json
{
  "success": true,
  "data": {
    "categories": [
      {
        "id": "web-development",
        "name": "Web Development",
        "project_count": 8
      },
      {
        "id": "mobile",
        "name": "Mobile",
        "project_count": 3
      }
    ]
  }
}
```

### 4. 🛠️ **Lista de tecnologías**

```http
GET /api/projects/technologies
```

### 5. ⭐ **Proyectos destacados**

```http
GET /api/projects/featured/list
```

**Ejemplo:**

```bash
curl "http://localhost:3000/api/projects/featured/list?limit=3"
```

### 6. 🔍 **Buscar proyectos**

```http
GET /api/projects/search/{term}
```

**Ejemplo:**

```bash
curl "http://localhost:3000/api/projects/search/portfolio?page=1&limit=5"
```

### 7. 👁️ **Proyecto específico**

```http
GET /api/projects/{id}
```

**Ejemplo:**

```bash
curl "http://localhost:3000/api/projects/1"
```

---

## 🔧 **ENDPOINTS DE ADMINISTRACIÓN**

### 8. ➕ **Crear proyecto**

```http
POST /api/projects/admin/projects
Content-Type: application/json
```

**Body:**

```json
{
  "title": "Mi Nuevo Proyecto",
  "description": "Descripción completa del proyecto",
  "technologies": ["React", "Node.js", "PostgreSQL"],
  "category": "web-development",
  "featured": true,
  "status": "completed",
  "links": {
    "github": "https://github.com/usuario/proyecto",
    "live": "https://miproyecto.com"
  },
  "images": {
    "thumbnail": "https://example.com/thumb.jpg",
    "gallery": ["https://example.com/img1.jpg", "https://example.com/img2.jpg"]
  },
  "tags": ["responsive", "api", "real-time"]
}
```

**Ejemplo con curl:**

```bash
curl -X POST http://localhost:3000/api/projects/admin/projects \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Portfolio Website",
    "description": "Mi portfolio personal con React",
    "technologies": ["React", "TypeScript", "Tailwind CSS"],
    "category": "web-development",
    "featured": true
  }'
```

### 9. ✏️ **Actualizar proyecto**

```http
PATCH /api/projects/admin/projects/{id}
Content-Type: application/json
```

**Body (campos opcionales):**

```json
{
  "title": "Título Actualizado",
  "featured": false,
  "status": "in-progress"
}
```

### 10. 🗑️ **Eliminar proyecto**

```http
DELETE /api/projects/admin/projects/{id}
```

**Ejemplo:**

```bash
curl -X DELETE http://localhost:3000/api/projects/admin/projects/1
```

---

## 🎯 **Casos de Uso Prácticos**

### **🏠 Homepage del Portfolio**

```javascript
// Obtener 3 proyectos destacados para la homepage
fetch('http://localhost:3000/api/projects/featured/list?limit=3')
  .then((res) => res.json())
  .then((data) => console.log(data.data.projects));
```

### **📋 Página de Proyectos con Filtros**

```javascript
// Proyectos de desarrollo web con paginación
const params = new URLSearchParams({
  category: 'web-development',
  page: '1',
  limit: '6',
  sort_by: 'created_at',
  sort_order: 'desc',
});

fetch(`http://localhost:3000/api/projects?${params}`)
  .then((res) => res.json())
  .then((data) => {
    console.log('Proyectos:', data.data.projects);
    console.log('Paginación:', data.data.pagination);
  });
```

### **🔍 Búsqueda de Proyectos**

```javascript
// Buscar proyectos que contengan "ecommerce"
fetch('http://localhost:3000/api/projects/search/ecommerce?limit=5')
  .then((res) => res.json())
  .then((data) => console.log('Resultados:', data.data.projects));
```

### **🛠️ Filtro por Tecnologías**

```javascript
// Proyectos que usen React y TypeScript
const technologies = 'React,TypeScript';
fetch(`http://localhost:3000/api/projects?technologies=${technologies}`)
  .then((res) => res.json())
  .then((data) => console.log('Proyectos React + TS:', data.data.projects));
```

---

## 🔧 **Scripts Disponibles**

```bash
# Desarrollo
yarn start:dev          # Servidor con hot reload
yarn start:debug        # Servidor con debug habilitado

# Producción
yarn build              # Compilar TypeScript
yarn start:prod         # Ejecutar versión compilada

# Testing
yarn test               # Tests unitarios
yarn test:e2e           # Tests end-to-end
yarn test:cov           # Coverage de tests

# Calidad de código
yarn lint               # Linter ESLint
yarn format             # Formatear con Prettier
```

---

## 📁 **Estructura del Proyecto**

```
src/
├── app.controller.ts          # Controlador principal
├── app.module.ts              # Módulo raíz
├── app.service.ts             # Servicio principal
├── main.ts                    # Punto de entrada
└── projects/                  # Módulo de proyectos
    ├── dto/                   # Data Transfer Objects
    │   ├── create-project.dto.ts
    │   ├── update-project.dto.ts
    │   └── response.dto.ts
    ├── entities/              # Entidades de datos
    │   └── project.entity.ts
    ├── projects.controller.ts # Controlador de proyectos
    ├── projects.service.ts    # Lógica de negocio
    └── projects.module.ts     # Módulo de proyectos
```

---

## 🚀 **Deployment**

### **Desarrollo Local**

```bash
yarn start:dev
# API disponible en http://localhost:3000
```

### **Producción**

```bash
# Compilar
yarn build

# Ejecutar
yarn start:prod
```

### **Docker (Opcional)**

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN yarn install --production
COPY dist ./dist
EXPOSE 3000
CMD ["node", "dist/main"]
```

---

## 🔄 **Configuración CORS**

El proyecto está configurado para aceptar peticiones desde:

- `http://localhost:3000` (servidor de desarrollo)
- `http://localhost:3001` (servidor alternativo)
- `http://localhost:4200` (Angular dev server)

Para agregar más orígenes, modifica `src/main.ts`:

```typescript
app.enableCors({
  origin: [
    'http://localhost:3000',
    'https://tu-dominio.com', // Agregar tu dominio
  ],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization'],
});
```

---

## 🛡️ **Validación de Datos**

El proyecto usa **class-validator** para validar automáticamente los DTOs:

- ✅ Campos requeridos validados
- ✅ Tipos de datos verificados
- ✅ Longitudes de string controladas
- ✅ URLs validadas en links
- ✅ Arrays de strings validados

---

## 📝 **Notas de Desarrollo**

- **UUIDs**: Se generan automáticamente usando `crypto.randomUUID()`
- **Paginación**: Incluye metadatos completos (página actual, total, etc.)
- **Búsqueda**: Funciona en títulos y descripciones (case-insensitive)
- **Ordenamiento**: Por cualquier campo con dirección configurable
- **Filtros**: Múltiples filtros combinables

---

## 🤝 **Contribuir**

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

## 📄 **Licencia**

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.
