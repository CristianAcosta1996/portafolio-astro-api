import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProjectsModule } from './projects/projects.module';
import { AuthModule } from './auth/auth.module';
import { appConfig, throttleConfig, jwtConfig } from './config/app.config';

@Module({
  imports: [
    // 📋 CONFIGURACIÓN: Variables de entorno
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig, throttleConfig, jwtConfig],
      envFilePath: ['.env.local', '.env'],
      expandVariables: true,
    }),

    // 🛡️ RATE LIMITING: Protección contra ataques DDoS
    ThrottlerModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => [
        {
          ttl: configService.get('throttle.ttl') * 1000, // Convertir a milisegundos
          limit: configService.get('throttle.limit'),
        },
      ],
      inject: [ConfigService],
    }),

    // 📦 MÓDULOS DE LA APLICACIÓN
    ProjectsModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
