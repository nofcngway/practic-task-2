# Практическое задание №2

Полноценное веб-приложение с каталогом товаров и авторизацией. Клиентская часть отображает список и карточку товара, а серверная предоставляет REST API, хранит данные в PostgreSQL и управляет пользовательскими сессиями.

## Деплой
[frontend](https://practic-task-web.onrender.com)
[backend](https://practic-task-api.onrender.com/docs)

## Стек

- **Frontend:** React 19 + Compiler, TypeScript, Vite, TanStack Router/Query, Tailwind CSS, Axios, Zod;
- **Backend:** NestJS, TypeScript, Prisma 7, PostgreSQL;
- **Авторизация:** JWT access token и refresh token в HTTP-only cookie;
- **Документация API:** ScalarUI;
- **Инфраструктура:** Docker Compose для локальной PostgreSQL и Render Blueprint для деплоя.

## Структура

```text
.
├── frontend/          # интерфейс на React
├── backend/           # NestJS API
├── docker-compose.yaml
├── makefile           # общие команды разработки
└── render.yaml        # конфигурация Render для деплоя
```

Подробности по частям приложения: [frontend/README.md](frontend/README.md) и [backend/README.md](backend/README.md).

## Быстрый запуск

### Требования

- Node.js 20+ и npm;
- Docker (для локальной БД);
- доступ в интернет при первом заполнении БД: сид загружает товары из DummyJSON.

### 1. Установить зависимости

```bash
make install
```

### 2. Настроить переменные окружения

Создайте файлы окружения по образцам:

```bash
cp .env.example .env
cp backend/.env.example backend/.env
```

Заполните корневой `.env` для Docker:

```dotenv
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=name
```

Для локального запуска укажите в `backend/.env` как минимум:

```dotenv
DB_URL="postgresql://postgres:postgres@localhost:5432/name?schema=public"
PORT=3000
FRONTEND_URL=http://localhost:5173
JWT_SECRET=replace-with-a-long-random-secret
JWT_ACCESS_TOKEN_TTL=15m
JWT_REFRESH_TOKEN_TTL=7d
COOKIE_DOMAIN=
```

`COOKIE_DOMAIN` оставьте пустым для localhost. Если API развернут отдельно от клиента, создайте также `frontend/.env` с `VITE_API_URL`, например `VITE_API_URL=https://api.example.com`.

### 3. Поднять базу и подготовить Prisma

```bash
make db-up
make prisma-generate
make db-push
make seed
```

### 4. Запустить приложение

В двух терминалах:

```bash
make backend
```

```bash
make frontend
```

После запуска откройте:

- клиент: http://localhost:5173;
- API-документацию: http://localhost:3000/docs.

## Основные команды

```bash
make build            # собрать frontend и backend
make lint             # проверить код линтерами
make db-up            # запустить PostgreSQL в Docker
make db-down          # остановить контейнеры
make prisma-generate  # сгенерировать Prisma Client
make db-push          # применить Prisma-схему к БД
make seed             # загрузить товары в БД
make clean            # удалить результаты сборки
```