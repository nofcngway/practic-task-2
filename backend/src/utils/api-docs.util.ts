import type { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { apiReference } from '@scalar/nestjs-api-reference';

export function setupApiDocs(app: INestApplication) {
  const configApiDocs = new DocumentBuilder()
    .setTitle('Project API')
    .setDescription('API Documentation for project')
    .setVersion('1.0.0')
    .addBearerAuth()
    .addCookieAuth('refreshToken')
    .build();

  const document = SwaggerModule.createDocument(app, configApiDocs);

  app.use(
    '/docs',
    apiReference({
      content: document,
    }),
  );
}
