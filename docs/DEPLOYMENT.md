# Deployment Guide

## Frontend — Vercel

The root `vercel.json` configures the SPA deployment.

### First deploy

```bash
npm i -g vercel
vercel login
vercel --cwd . --prod
```

Or connect the GitHub repo in the Vercel dashboard:
- **Framework preset:** Other
- **Build command:** `cd frontend && npm ci && npm run build`
- **Output directory:** `frontend/dist`
- **Install command:** `cd frontend && npm ci`

### Environment variables (Vercel dashboard → Settings → Environment Variables)

| Variable | Value | Notes |
|----------|-------|-------|
| `VITE_BACKEND_URL` | `https://procasto-ai.onrender.com` | Your Render service URL |

The Supabase keys are served by the backend at `/api/config` and injected at runtime — no Vercel env vars needed for them.

---

## Backend — Render (Docker)

One-click deploy:

```
https://render.com/deploy?repo=https://github.com/jeevanshbhatia650-rgb/PROCASTO_AI
```

The only value to paste is `GEMINI_API_KEY`. Everything else is pre-filled in `render.yaml`.

### Manual setup

1. Create a **Web Service** → **Docker** → point to this repo.
2. Set the env vars from `render.yaml` (copy them).
3. Set `GEMINI_API_KEY` from [Google AI Studio](https://aistudio.google.com/).
4. Set `TOKEN_ENCRYPTION_KEY`:
   ```bash
   python -c "from cryptography.fernet import Fernet; print(Fernet.generate_key().decode())"
   ```
5. Deploy. First build takes ~5 minutes (embedding model download).
6. Copy the Render URL and set it as `VITE_BACKEND_URL` in Vercel.
7. Add the Vercel URL to `CORS_ORIGINS` in Render (already set to `https://procasto.vercel.app`).

---

## Supabase

The project uses a shared Supabase instance. For your own instance:

1. Create a project at [supabase.com](https://supabase.com).
2. Run the migrations in `supabase/`:
   ```bash
   supabase db push
   ```
3. Update `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` in `render.yaml` (or Render env vars).

---

## Hugging Face Spaces

The `README.md` front-matter configures the Space (SDK: docker, app_port: 8000).
Push to the `space` remote:

```bash
git push space main
```
