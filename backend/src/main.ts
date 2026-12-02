import { NestFactory } from '@nestjs/core'
import { ConfigService } from '@nestjs/config'
import { ValidationPipe } from '@nestjs/common'
import cookieParser from 'cookie-parser'
import { AppModule } from './app.module.js'
import { setupApiDocs } from './utils/api-docs.util.js'

async function bootstrap() {
	const app = await NestFactory.create(AppModule)

	app.use(cookieParser())
	app.useGlobalPipes(
		new ValidationPipe({
			whitelist: true,
			forbidNonWhitelisted: true,
		}),
	)

	const config = app.get(ConfigService)
	app.enableCors({
		origin: config.get<string>('FRONTEND_URL') ?? 'http://localhost:5173',
		credentials: true,
	})

	setupApiDocs(app)

	const port = config.get<number>('PORT') ?? 3000

	await app.listen(port)
}
await bootstrap()
