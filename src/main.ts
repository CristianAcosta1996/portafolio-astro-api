import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';
import * as compression from 'compression';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  // 🛡️ SEGURIDAD: Headers de seguridad (solo en producción)
  if (configService.get('app.helmetEnabled')) {
    app.use(helmet());
  }

  // ⚡ PERFORMANCE: Compresión de respuestas
  app.use(compression());

  // 🌐 CORS: Configuración dinámica según entorno
  const corsOrigins = configService.get<string[]>('app.corsOrigins');
  app.enableCors({
    origin: corsOrigins,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  });

  // 📚 SWAGGER: Solo en desarrollo
  if (configService.get('app.enableSwagger')) {
    const config = new DocumentBuilder()
      .setTitle('Portfolio Backend API')
      .setDescription('API REST completa para gestionar proyectos de portfolio personal')
      .setVersion('1.0')
      .addTag('projects', 'Operaciones relacionadas con proyectos')
      .addTag('admin', 'Operaciones de administración (requiere autenticación)')
      .addTag('auth', 'Autenticación y autorización')
      .addBearerAuth(
        {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          name: 'JWT',
          description: 'Enter JWT token',
          in: 'header',
        },
        'JWT-auth',
      )
      .build();

    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api/docs', app, document, {
      customSiteTitle: 'Portfolio API Documentation',
      customfavIcon: 'https://nestjs.com/img/logo-small.svg',
      swaggerOptions: {
        persistAuthorization: true,
        tagsSorter: 'alpha',
        operationsSorter: 'alpha',
      },
    });

    console.log('📖 Swagger UI disponible en: http://localhost:3000/api/docs');
  }

  // ✅ VALIDACIÓN: Pipes globales para validar datos
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  const port = configService.get<number>('app.port');
  const nodeEnv = configService.get<string>('app.nodeEnv');

  await app.listen(port);

  // 📢 LOGS DE INICIO
  console.log(`🚀 Servidor iniciado en puerto ${port}`);
  console.log(`🌍 Entorno: ${nodeEnv.toUpperCase()}`);
  console.log(`🔒 Seguridad: ${configService.get('app.helmetEnabled') ? 'ACTIVADA' : 'DESACTIVADA'}`);
  console.log(`📝 CORS permitidos: ${corsOrigins.join(', ')}`);

  if (nodeEnv === 'production') {
    console.log('🛡️ MODO PRODUCCIÓN: Configuración de seguridad aplicada');
  } else {
    console.log('🔧 MODO DESARROLLO: Configuración permisiva para desarrollo');
  }
}
bootstrap();
