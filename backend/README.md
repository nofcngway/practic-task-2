# Backend

REST API приложения каталога товаров. Сервер написан на NestJS, использует PostgreSQL через Prisma и JWT-авторизацию.

## Возможности

- регистрация, вход, выход и восстановление сессии;
- access token в ответе API и refresh token в защищённой HTTP-only cookie;
- ротация refresh token и хранение сессий в базе;
- просмотр текущего пользователя;
- защищённые список товаров и страница товара;
- валидация входных данных и интерактивная API-документация.

## Установка и запуск

Из каталога `backend`:

```bash
npm ci
cp .env.example .env
npx prisma generate
npx prisma db push
npm run db:seed
npm run start:dev
```

API документация по адресу `http://localhost:3000/docs`.

Для запуска PostgreSQL из корня репозитория используйте `make db-up`.

## Переменные окружения

| Переменная | Назначение | Пример |
| --- | --- | --- |
| `DB_URL` | строка подключения PostgreSQL | `postgresql://postgres:postgres@localhost:5432/practic_task?schema=public` |
| `PORT` | порт API | `3000` |
| `FRONTEND_URL` | разрешённый origin для CORS | `http://localhost:5173` |
| `JWT_SECRET` | секрет подписи JWT | длинная случайная строка |
| `JWT_ACCESS_TOKEN_TTL` | срок действия access token | `15m` |
| `JWT_REFRESH_TOKEN_TTL` | срок действия refresh token | `7d` |
| `COOKIE_DOMAIN` | домен cookie; пустая строка для localhost | `` |

## API

| Метод | Маршрут | Описание |
| --- | --- | --- |
| `POST` | `/auth/signup` | Создать аккаунт и получить access token |
| `POST` | `/auth/login` | Войти и получить access token |
| `POST` | `/auth/refresh` | Обновить пару токенов |
| `POST` | `/auth/logout` | Завершить текущую сессию |
| `GET` | `/auth/me` | Получить профиль |
| `GET` | `/products` | Получить каталог |
| `GET` | `/products/:id` | Получить товар |

## Данные и Prisma

Схема находится в `prisma/schema.prisma`. В ней определены `User`, `RefreshSession` и `Product`. Команда `npm run db:seed` после сборки получает каталог из DummyJSON и создаёт или обновляет товары по их ID.

При изменении схемы выполните:

```bash
npx prisma generate
npx prisma db push
```

## Скрипты

```bash
npm run start:dev     # разработка с перезагрузкой
npm run build         # сборка в dist/
npm run start:prod    # запуск собранного приложения
npm run lint          # проверка oxlint
npm run format:check  # проверка форматирования
npm run format:write  # форматирование исходников
npm run db:seed       # заполнить каталог товарами
```
