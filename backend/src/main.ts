import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { ValidationPipe } from '@nestjs/common';
import cookieParser from 'cookie-parser';
import { AppModule } from './app.module.js';
import { setupApiDocs } from './utils/api-docs.util.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.use(cookieParser());
  app.useGlobalPipes(
    new ValidationPipe({
      // нужны ли они ?
      // whitelist: true, // удаляет свойства, которых нет в DTO
      // forbidNonWhitelisted: true, // выбрасывает 400 при лишних полях
      // transform: true, // преобразует типы (строки в числа/даты)
    }),
  );

  app.enableCors({
    origin: 'http://localhost:5173',
    credentials: true,
  });

  setupApiDocs(app);

  const config = app.get(ConfigService);
  const port = config.get<number>('PORT') ?? 3000;

  await app.listen(port);
}
await bootstrap();
