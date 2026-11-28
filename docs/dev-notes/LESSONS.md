# Lessons Learned

## 2026-11-29 — Vercel deployment structure

**Problem:** Root `vercel.json` had `"deploymentEnabled": false` (originally set to disable
git-triggered deploys for the backend), but this also blocked the frontend SPA deploy.

**Fix:** Promote the root `vercel.json` to a full SPA config (rewrites, CSP headers, asset caching).
The backend has its own `backend/vercel.json` that still disables git-triggered deploys for the
backend sub-directory.

**Lesson:** Keep one `vercel.json` per deployable unit at its root. The root config is the frontend's
config; the backend is Docker-only on Render.

---

## 2026-11-01 — Embedding model on cold start

**Problem:** FastEmbed downloads the model on first import. Render's free plan has an ephemeral
filesystem — every cold start re-downloads ~80 MB.

**Fix:** `RUN python -c "from app.retrieval.embedder import FastEmbedEmbedder; FastEmbedEmbedder()"`
in the Dockerfile bakes the model into the image layer. Cold starts are now sub-10 seconds.

**Lesson:** Any model or large asset that is expensive to download must be baked into the Docker
image, not fetched at runtime, when deploying to ephemeral hosts.

---

## 2026-10-15 — WebSocket reconnect under Render's proxy

**Problem:** Render's HTTP/2 proxy was silently dropping WebSocket connections after 60 seconds.

**Fix:** Switched the WS endpoint to send a ping frame every 30 seconds from the server side.
The browser client reconnects automatically with exponential backoff on close.

**Lesson:** Always implement server-side heartbeats for WebSocket connections behind a proxy. Never
rely on the proxy's idle timeout being long enough.

---

## 2026-10-08 — CSP blocking voice input

**Problem:** `Content-Security-Policy: default-src 'self'` blocked the Web Speech API's internal
audio processing in Chrome.

**Fix:** `microphone=(self)` in `Permissions-Policy` is sufficient; no changes to CSP needed.
The browser's speech recognition runs in a sandboxed subprocess that doesn't trigger CSP.

**Lesson:** Test CSP with real browser features (microphone, camera) before deploying; DevTools'
CSP violation reporter doesn't surface all Speech API issues.
