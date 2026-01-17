// src/main.ts
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import helmet from 'helmet';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 1. Global Middleware: Security
  app.use(helmet()); // Set essential security headers
  app.enableCors({ origin: true, credentials: true }); // Configure CORS strictly

  // 2. Global Pipe: Validation
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Strip properties not defined in DTOs
      transform: true, // Automatically convert types
    }),
  );

  // 3. Documentation (Swagger)
  const config = new DocumentBuilder()
    .setTitle('Creative Academy API')
    .setDescription('The API documentation for the Creative Academy backend.')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document);

  // 4. Start the application
  await app.listen(5000);
  console.log(`Application is running on: ${await app.getUrl()}`);
}
bootstrap();