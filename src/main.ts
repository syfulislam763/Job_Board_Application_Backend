import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Global prefix for all routes
  app.setGlobalPrefix('api');

  // Enable CORS so a frontend can talk to this backend
  app.enableCors();

  // Global validation pipe — automatically validates all incoming DTOs
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,        // strips unknown fields
      forbidNonWhitelisted: false,
      transform: true,        // auto-transform types (e.g. string -> number)
    }),
  );

  // ── Swagger Setup ────────────────────────────────────────────────────────
  const config = new DocumentBuilder()
    .setTitle('Job Board API')
    .setDescription(
      'A full-featured Job Board backend. Use the /api/auth/signup or /api/auth/login endpoint first, copy the token, then click "Authorize" and paste it as: Bearer <your_token>',
    )
    .setVersion('1.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Enter your JWT token here',
      },
      'JWT-auth', // This name is referenced in controllers with @ApiBearerAuth('JWT-auth')
    )
    .addTag('Auth', 'Signup and login endpoints')
    .addTag('Companies', 'Company profile management')
    .addTag('Jobs', 'Job listing management')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document, {
    swaggerOptions: {
      persistAuthorization: true, // keeps token across page refreshes
    },
  });
  // ────────────────────────────────────────────────────────────────────────

  const port = process.env.PORT || 3000;
  await app.listen(port);

  console.log(`\nServer running at:      http://localhost:${port}/api`);
  console.log(`Swagger docs available: http://localhost:${port}/api/docs\n`);
}

bootstrap();
