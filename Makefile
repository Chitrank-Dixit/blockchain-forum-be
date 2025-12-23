
.PHONY: help up down build logs shell-app shell-db shell-redis clean test migrate seed

# Help command to list available commands
help:
	@echo "Available commands:"
	@echo "  make up          - Start all services (background mode)"
	@echo "  make down        - Stop all services"
	@echo "  make build       - Build docker images"
	@echo "  make logs        - Follow logs of all services"
	@echo "  make shell-app   - Access shell in 'app' container"
	@echo "  make shell-db    - Access shell in 'db' container"
	@echo "  make shell-redis - Access shell in 'redis' container"
	@echo "  make test        - Run tests inside 'app' container"
	@echo "  make migrate     - Run database migrations"
	@echo "  make seed        - Seed database"
	@echo "  make clean       - Stop services and remove volumes"

# Start services
up:
	docker-compose up -d

# Stop services
down:
	docker-compose down

# Build images
build:
	docker-compose build

# View logs
logs:
	docker-compose logs -f

# Access App Shell
shell-app:
	docker-compose exec app /bin/bash

# Access DB Shell
shell-db:
	docker-compose exec db bash

# Access Redis Shell
shell-redis:
	docker-compose exec redis sh

# Run Tests
test:
	docker-compose exec app bun test

# Run Migrations
migrate:
	docker-compose exec app bun run db:migrate

# Seed Database
seed:
	docker-compose exec app bun run db:seed

# Clean up
clean:
	docker-compose down -v
