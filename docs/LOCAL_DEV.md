# Local Development Guide

## Prerequisites

| Tool | Version | Purpose |
|------|---------|---------|
| Python | 3.12+ | Backend |
| [uv](https://docs.astral.sh/uv/) | latest | Python package manager |
| Node.js | 22+ | Frontend |
| npm | 10+ | Frontend package manager |

## 1. Clone and configure

```bash
git clone https://github.com/jeevanshbhatia650-rgb/PROCASTO_AI.git
cd PROCASTO_AI
cp .env.example .env
# Edit .env — at minimum set GEMINI_API_KEY
```

## 2. Run the backend

```bash
cd backend
uv sync --extra dense        # installs all deps including the embedding model
uv run uvicorn app.main:create_app --factory --reload --port 8000
```

The API is now at `http://localhost:8000`. Open `http://localhost:8000/healthz` to verify.

**Tip:** Set `LLM_PROVIDER=fake` in `.env` to skip the Gemini key and use template answers.

## 3. Run the frontend

```bash
cd frontend
npm ci
cp .env.example .env.local
# .env.local already has VITE_BACKEND_URL=http://localhost:8000 — no edits needed for local dev
# (the Vite dev server also proxies /api /auth /ws automatically, so VITE_BACKEND_URL can stay empty locally)
npm run dev
```

The app opens at `http://localhost:5180`.

## 4. Run tests

```bash
# Backend unit + integration tests
cd backend && uv run pytest

# Frontend unit tests
cd frontend && npm test

# Type-check
cd frontend && npx tsc --noEmit
```

## 5. Useful Make targets

```bash
make dev          # start both servers concurrently (requires concurrently)
make test         # run all tests
make lint         # ruff + eslint + tsc
make types        # regenerate frontend types from backend schema
```

## Troubleshooting

| Symptom | Fix |
|---------|-----|
| `Connecting…` spinner on the demo page | Backend isn't running. Check port 8000. |
| `Failed to fetch` on API calls | `VITE_BACKEND_URL` mismatch — check `.env.local` |
| Embedding model re-downloads on every start | Set `FASTEMBED_CACHE_PATH` to a persistent directory |
| `SUPABASE_URL is not set` warning | Expected in fake-LLM mode; accounts are disabled. |
