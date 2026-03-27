import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api');

  app.enableCors();

  
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,      
      forbidNonWhitelisted: false,
      transform: true,       
    }),
  );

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
      'JWT-auth', 
    )
    .addTag('Auth', 'Signup and login endpoints')
    .addTag('Companies', 'Company profile management')
    .addTag('Jobs', 'Job listing management')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document, {
    swaggerOptions: {
      persistAuthorization: true, 
    },
  });
 
  const port = process.env.PORT || 3000;
  await app.listen(port);

  console.log(`\nServer running at:      http://localhost:${port}/api`);
  console.log(`Swagger docs available: http://localhost:${port}/api/docs\n`);
}

bootstrap();
