import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { apiReference } from '@scalar/nestjs-api-reference';
import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const configApiDocs = new DocumentBuilder()
    .setTitle('Project API')
    .setDescription('API Documentation for project')
		.setVersion('0.0.1')
    .build();

  const document = SwaggerModule.createDocument(app, configApiDocs);

  app.use(
    '/docs',
    apiReference({
      content: document,
    }),
	);
  
  const config = app.get(ConfigService);
	const port = config.get<number>('PORT') ?? 3000;
  
  await app.listen(port);
}
await bootstrap();
