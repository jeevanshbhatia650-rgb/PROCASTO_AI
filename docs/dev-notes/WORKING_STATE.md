# Working state and dev notes

## Current state (2026-11-29)

Both services are deployed and healthy:

| Service | URL | Status |
|---------|-----|--------|
| Frontend | https://procasto.vercel.app | ✅ Live |
| Backend | https://procasto-ai.onrender.com | ✅ Live (kept awake by GitHub Action) |

## Known caveats

- Render's free plan sleeps after 15 minutes of inactivity. The keep-alive workflow pings every 10 minutes to prevent this.
- The embedding model (`all-MiniLM-L6-v2`) is baked into the Docker image; first build after a pyproject change takes ~5 minutes.
- ChromaDB is stored on Render's ephemeral disk — it is rebuilt from the manuals in `backend/data/manuals/` on each cold start. This takes ~30 seconds and is parallelised with the embedding-model load.

## Vercel deployment notes

- Root `vercel.json` controls the build. Framework preset must be "Other" (not Next.js).
- Build command: `cd frontend && npm ci && npm run build`
- Output directory: `frontend/dist`
- Required env var: `VITE_BACKEND_URL=https://procasto-ai.onrender.com`
- The CSP in `vercel.json` is strict; if you add a new external service, add its origin to `connect-src`.

## Recent structural changes

- Root `vercel.json` promoted from stub to full SPA config (2026-11-29)
- Added `CHANGELOG.md`, `CONTRIBUTING.md`, `SECURITY.md`, `CODE_OF_CONDUCT.md`
- Added `docs/ARCHITECTURE.md`, `docs/API.md`, `docs/DEPLOYMENT.md`, `docs/LOCAL_DEV.md`, `docs/DEMO.md`
- Added `frontend/.env.example`, `frontend/.nvmrc`, PWA manifest, Open Graph meta
- Added GitHub Actions CI for frontend (lint + typecheck + test + build)
- Added `robots.txt` and `sitemap.xml`

## Supabase schema

See `supabase/` for migrations. The deployed instance is at:
`https://duaaijaftvrvkluhjxxo.supabase.co`

Row-level security is enabled on all tables.
