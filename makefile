.PHONY: install backend frontend build lint db-up db-down prisma-generate db-push seed clean

install:
	npm ci --prefix frontend
	npm ci --prefix backend

backend:
	cd backend && npm run start:dev

frontend:
	cd frontend && npm run dev

build:
	cd backend && npm run build
	cd frontend && npm run build

lint:
	cd backend && npm run lint
	cd frontend && npm run lint

db-up:
	docker compose up -d db

db-down:
	docker compose down

prisma-generate:
	cd backend && npx prisma generate

db-push:
	cd backend && npx prisma db push

seed:
	cd backend && npm run db:seed

clean:
	rm -rf frontend/dist backend/dist
