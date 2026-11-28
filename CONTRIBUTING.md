# Contributing to PROCASTO

Thank you for your interest in contributing! This document explains how to get started.

## Project layout

```
PROCASTO_AI/
├── backend/          Python FastAPI + WebSocket engine
│   ├── app/          Application code
│   ├── data/         Manuals, vector DB, device YAML
│   └── tests/        Unit and integration tests (pytest)
├── frontend/         React 19 + Vite + Tailwind CSS SPA
│   ├── src/          Application source
│   └── public/       Static assets
├── supabase/         Supabase schema migrations
├── data/real/        Raw Samsung fault-code CSVs
├── docs/             Architecture, API reference, deployment guides
├── e2e/              End-to-end tests (Playwright)
├── video/            Demo film source
└── .github/          CI workflows
```

## Running locally

See [`docs/LOCAL_DEV.md`](docs/LOCAL_DEV.md) for the full guide. Quick start:

```bash
# Backend
cd backend
uv sync --extra dense
cp ../.env.example .env   # fill in GEMINI_API_KEY
uvicorn app.main:create_app --factory --reload

# Frontend (separate terminal)
cd frontend
npm ci
cp .env.example .env.local   # set VITE_BACKEND_URL=http://localhost:8000
npm run dev
```

## Running tests

```bash
# Backend
cd backend && uv run pytest

# Frontend
cd frontend && npm test

# E2E (requires both servers running)
cd e2e && npx playwright test
```

## Code style

- **Backend:** `ruff format` + `ruff check` (configured in `pyproject.toml`)
- **Frontend:** `eslint` + `tsc --noEmit` (run `npm run lint`)

## Submitting changes

1. Fork the repo and create a feature branch from `main`.
2. Make your changes with focused, atomic commits.
3. Ensure all tests pass locally.
4. Open a pull request with a clear description of what changed and why.

## Commit message convention

We use [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add X
fix: correct Y in Z
docs: update deployment guide
refactor: simplify clause extractor
test: add unit tests for session manager
chore: bump fastembed to 0.4.1
```
