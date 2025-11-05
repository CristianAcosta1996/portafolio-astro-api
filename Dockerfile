# 🐳 Portfolio Backend API - Dockerfile optimizado para AWS
FROM node:18-alpine AS base
RUN apk add --no-cache libc6-compat
WORKDIR /app
COPY package*.json yarn.lock* ./

# Etapa de dependencias
FROM base AS deps
RUN yarn install --frozen-lockfile

# Etapa de build
FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN yarn build

# Imagen de producción (optimizada para AWS ECS/Fargate)
FROM node:18-alpine AS runner
WORKDIR /app

# Crear usuario no-root
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nestjs

# Copiar archivos compilados
COPY --from=builder --chown=nestjs:nodejs /app/dist ./dist
COPY --from=builder --chown=nestjs:nodejs /app/node_modules ./node_modules
COPY --from=builder --chown=nestjs:nodejs /app/package.json ./package.json

# Copiar health check
COPY --chown=nestjs:nodejs healthcheck.js ./healthcheck.js

USER nestjs

EXPOSE 3000

# Health check para AWS ECS
HEALTHCHECK --interval=60s --timeout=5s --start-period=30s --retries=3 \
  CMD node healthcheck.js

CMD ["node", "dist/main"]
