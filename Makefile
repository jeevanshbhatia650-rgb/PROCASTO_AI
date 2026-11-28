# Makefile — dev convenience targets
# Requires: uv (Python), npm (Node), concurrently (npm i -g concurrently)

.PHONY: dev backend frontend test lint types help

## Start both servers concurrently (requires `npm i -g concurrently`)
dev:
	concurrently \
	  --names "backend,frontend" \
	  --prefix-colors "cyan,magenta" \
	  "make backend" \
	  "make frontend"

## Start the backend only
backend:
	cd backend && uv run uvicorn app.main:create_app --factory --reload --port 8000

## Start the frontend only
frontend:
	cd frontend && npm run dev

## Run all tests
test:
	cd backend && uv run pytest
	cd frontend && npm test

## Lint everything
lint:
	cd backend && uv run ruff format --check . && uv run ruff check .
	cd frontend && npm run lint

## Regenerate frontend TypeScript types from backend schema
types:
	cd backend && uv run python scripts/export_schema.py
	cd frontend && npm run types

## Show this help
help:
	@grep -E '^##' Makefile | sed 's/## //'
