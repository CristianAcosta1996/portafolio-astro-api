# 🛡️ Portfolio Backend API - Guía de Seguridad y Deployment

## 🚀 **CONFIGURACIÓN COMPLETA DE SEGURIDAD**

Tu proyecto ahora incluye **seguridad de nivel empresarial** con configuración dual para desarrollo y producción.

---

## 🔧 **MODOS DE OPERACIÓN**

### 🟢 **Modo Desarrollo** (Permisivo)

```bash
yarn start:dev
```

**Características:**

- ✅ Swagger habilitado en `/api/docs`
- ✅ CORS permisivo para desarrollo local
- ✅ Rate limiting relajado (1000 req/min)
- ✅ Sin helmet (headers de seguridad desactivados)
- ✅ Endpoints de administración SIN autenticación

### 🔴 **Modo Producción** (Seguro)

```bash
yarn start:prod
```

**Características:**

- 🛡️ Swagger DESHABILITADO
- 🛡️ CORS restrictivo (solo tu dominio)
- 🛡️ Rate limiting estricto (60 req/min)
- 🛡️ Helmet activado (headers de seguridad)
- 🛡️ Endpoints de administración CON autenticación JWT

---

## 🔑 **AUTENTICACIÓN**

### **Login de Administrador**

```bash
POST /api/auth/login
```

**Credenciales por defecto:**

```json
{
  "username": "admin",
  "password": "admin123"
}
```

**Respuesta:**

```json
{
  "access_token": "jwt-token-aqui",
  "expires_in": "1h"
}
```

### **Usar el Token JWT**

```bash
# Agregar en headers
Authorization: Bearer jwt-token-aqui
```

---

## 🔒 **ENDPOINTS PROTEGIDOS**

Estos endpoints requieren autenticación JWT **SOLO EN PRODUCCIÓN**:

1. `POST /api/projects/admin/projects` - Crear proyecto
2. `PATCH /api/projects/admin/projects/:id` - Actualizar proyecto
3. `DELETE /api/projects/admin/projects/:id` - Eliminar proyecto

---

## ⚙️ **CONFIGURACIÓN DE ENTORNO**

### **Para Desarrollo (.env)**

```env
NODE_ENV=development
PORT=3000
CORS_ORIGINS=http://localhost:3000,http://localhost:3001,http://localhost:4200
THROTTLE_TTL=60
THROTTLE_LIMIT=1000
ENABLE_SWAGGER=true
HELMET_ENABLED=false
JWT_SECRET=dev-secret-key-change-me
JWT_EXPIRES_IN=24h
```

### **Para Producción (.env.production)**

```env
NODE_ENV=production
PORT=3000
CORS_ORIGINS=https://tu-dominio.com,https://www.tu-dominio.com
THROTTLE_TTL=60
THROTTLE_LIMIT=60
ENABLE_SWAGGER=false
HELMET_ENABLED=true
JWT_SECRET=GENERAR_SECRETO_SEGURO_64_CARACTERES
JWT_EXPIRES_IN=1h
```

---

## 🔐 **GENERAR SECRETOS SEGUROS**

### **Generar JWT Secret**

```bash
yarn generate:jwt
```

### **Hashear Password de Admin**

```bash
yarn hash:password tu-nueva-password
```

---

## 🚀 **DEPLOYMENT**

### **1. Preparar para Producción**

1. **Configurar variables de entorno:**

   ```bash
   # Copiar template de producción
   cp .env.production .env

   # Editar con valores reales
   nano .env
   ```

2. **Generar JWT secret seguro:**

   ```bash
   yarn generate:jwt
   # Copiar output al .env
   ```

3. **Cambiar password de admin:**
   ```bash
   yarn hash:password miPasswordSeguro123
   # Actualizar en auth.service.ts
   ```

### **2. Deploy en Diferentes Plataformas**

#### **🟣 Heroku**

```bash
# Instalar Heroku CLI
heroku create mi-portfolio-api
heroku config:set NODE_ENV=production
heroku config:set CORS_ORIGINS=https://midominio.com
heroku config:set JWT_SECRET=tu-jwt-secret-seguro
git push heroku main
```

#### **🟦 Railway**

```bash
# railway.app - Conectar GitHub repo
# Agregar variables de entorno en dashboard
```

#### **🟡 Vercel**

```bash
# vercel.com - Import GitHub repo
# Agregar variables de entorno en settings
```

#### **🟠 DigitalOcean/VPS**

```bash
# Instalar Node.js y PM2
npm install -g pm2
yarn build
pm2 start dist/main.js --name portfolio-api
pm2 startup
pm2 save
```

---

## 🔍 **TESTING DE SEGURIDAD**

### **1. Verificar Configuración**

```bash
# Desarrollo
curl http://localhost:3000/api/docs
# Debería mostrar Swagger UI

# Producción
curl https://tu-api.com/api/docs
# Debería devolver 404
```

### **2. Test de Rate Limiting**

```bash
# Hacer múltiples requests rápido
for i in {1..70}; do curl http://localhost:3000/api/projects; done
# Debería bloquearse después del límite
```

### **3. Test de Autenticación**

```bash
# Sin token (debería fallar en producción)
curl -X POST https://tu-api.com/api/projects/admin/projects

# Con token (debería funcionar)
curl -X POST https://tu-api.com/api/projects/admin/projects \
  -H "Authorization: Bearer jwt-token-aqui"
```

---

## ⚠️ **CHECKLIST DE SEGURIDAD**

### **Antes de Deployment:**

- [ ] ✅ Variables de entorno configuradas
- [ ] ✅ JWT secret generado (64+ caracteres)
- [ ] ✅ Password de admin cambiado
- [ ] ✅ CORS_ORIGINS actualizado con tu dominio
- [ ] ✅ NODE_ENV=production
- [ ] ✅ Swagger deshabilitado
- [ ] ✅ Rate limiting configurado
- [ ] ✅ Headers de seguridad activados

### **Post-Deployment:**

- [ ] ✅ SSL/TLS configurado (HTTPS)
- [ ] ✅ Endpoints protegidos funcionando
- [ ] ✅ Rate limiting activo
- [ ] ✅ Logs monitoreados
- [ ] ✅ Backups configurados (si tienes BD)

---

## 📊 **MONITOREO**

### **Logs Importantes:**

```bash
# Ver logs de la aplicación
pm2 logs portfolio-api

# Buscar intentos de acceso no autorizados
grep "Unauthorized" logs/app.log

# Verificar rate limiting
grep "Too Many Requests" logs/app.log
```

---

## 🆘 **TROUBLESHOOTING**

### **Problema: JWT no funciona**

```bash
# Verificar secret
echo $JWT_SECRET

# Regenerar token
curl -X POST /api/auth/login -d '{"username":"admin","password":"admin123"}'
```

### **Problema: CORS error**

```bash
# Verificar configuración
echo $CORS_ORIGINS

# Agregar tu dominio frontend
CORS_ORIGINS=https://tu-frontend.com
```

### **Problema: Rate limiting muy estricto**

```bash
# Ajustar en .env
THROTTLE_LIMIT=100
```

---

## 🎯 **COMANDOS ÚTILES**

```bash
# Desarrollo con seguridad relajada
yarn start:dev

# Producción con seguridad completa
yarn start:prod

# Compilar y ejecutar en producción
yarn deploy:prod

# Generar JWT secret
yarn generate:jwt

# Hashear password
yarn hash:password miPassword123

# Verificar código
yarn lint

# Ejecutar tests
yarn test
```

---

## 🔗 **ENDPOINTS FINALES**

### **🔓 Públicos (Sin autenticación)**

- `GET /api/projects` - Listar proyectos
- `GET /api/projects/:id` - Proyecto específico
- `GET /api/projects/categories` - Lista categorías
- `GET /api/projects/technologies` - Lista tecnologías
- `GET /api/projects/featured/list` - Proyectos destacados
- `GET /api/projects/search/:term` - Buscar proyectos

### **🔐 Privados (Con JWT en producción)**

- `POST /api/auth/login` - Login administrador
- `POST /api/projects/admin/projects` - Crear proyecto
- `PATCH /api/projects/admin/projects/:id` - Actualizar proyecto
- `DELETE /api/projects/admin/projects/:id` - Eliminar proyecto

---

**¡Tu API está lista para producción con seguridad empresarial! 🚀🛡️**
