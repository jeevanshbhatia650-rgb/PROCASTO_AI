# Architecture — PROCASTO

> This document is the prose companion to [`docs/architecture.png`](architecture.png).

## Overview

PROCASTO is a streaming live-RAG voice assistant for Samsung SmartThings homes. It is split into two independently deployed services:

| Service | Host | Technology |
|---------|------|------------|
| **Frontend** (SPA) | Vercel | React 19, Vite, Tailwind CSS v4 |
| **Backend** (engine) | Render (Docker) | Python 3.12, FastAPI, WebSockets, ChromaDB |

---

## Frontend

The SPA is a React 19 application built with Vite. All routing is client-side (`react-router` v7). Pages are code-split with `React.lazy`; only the landing page loads on first visit.

Key directories:

```
frontend/src/
├── app/routes.tsx         Client-side router
├── components/            Reusable UI primitives
│   ├── glass/             Frosted-glass design tokens
│   ├── hood/              "Under the Hood" observability panel
│   ├── user/              Chat, device grid, answer cards
│   └── layout/            Split-pane and navigation shell
├── hooks/                 Speech input, keyboard shortcuts, timers
├── lib/
│   ├── backend.ts         VITE_BACKEND_URL resolver + socket URL helper
│   ├── ws.ts              Typed WebSocket client with reconnect
│   ├── store.ts           Zustand global state
│   └── protocol.ts        Message type definitions (mirrors backend models)
└── pages/                 Route-level components
```

The build variable `VITE_BACKEND_URL` points to the Render service. When empty (Docker monolith), the frontend talks to the same origin.

---

## Backend

The FastAPI application starts with `create_app()` (application factory). It exposes:

- `GET /healthz` — liveness probe
- `GET /api/config` — runtime feature flags (auth on/off, Supabase keys, LLM provider)
- `WS /ws/{session_id}` — the main duplex channel
- `POST /api/account/*` — Supabase-authenticated account endpoints
- `GET|POST /auth/smartthings/*` — SmartThings OAuth flow
- `POST /api/alexa` — Alexa custom-skill endpoint

### Streaming live-RAG pipeline

```
Voice → NLU (clause extractor) → query plan
                                      │
                 ┌────────────────────┼────────────────────┐
                 │                    │                     │
           live state            manual search        session context
         (SmartThings)          (ChromaDB + BM25)    (conversation history)
                 └────────────────────┼────────────────────┘
                                      │
                                 LLM composer
                                      │
                                 streaming answer
```

The key innovation is the **head start**: the clause extractor fires before the user finishes speaking, so the first retrieval call overlaps with the tail of the utterance.

### Agent system

Three parallel diagnosis agents (`app/agent/`):
1. **Intent** — classifies the fault and device
2. **Diagnose** — retrieves fault-code context and proposes a fix
3. **Preferences** — checks past user behaviour

Results are merged by the **orchestrator** (`app/planning/orchestrator.py`) and presented as a consensus card.

### LLM tiers

`app/llm/tiers.py` implements a hedged multi-provider fallback:
- Tier list configurable via `LLM_TIERS` env var
- Each tier has a per-request timeout; after `LLM_HEDGE_MS` the next tier races in parallel
- Providers: Gemini, Groq, OpenRouter, Hugging Face Inference

### Vector database

ChromaDB with FastEmbed (`all-MiniLM-L6-v2`) for dense retrieval. BM25 runs alongside for sparse matching. The embedding model is baked into the Docker image to survive cold starts on Render's ephemeral filesystem.

---

## Data flow — demo home

```
Browser → WS connect → session created (simulated home assigned)
Browser → keyboard shortcut (1–5) → POST /api/demo/inject → device state updated → WS push
Browser → voice/text → WS send → pipeline → streaming tokens → WS push → UI update
```

---

## Deployment

See [`docs/DEPLOYMENT.md`](DEPLOYMENT.md) for step-by-step instructions.
