# Changelog

All notable changes to PROCASTO are documented here.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

---

## [Unreleased]

### Added
- Vercel deployment config (`vercel.json`) with security headers, CSP, and SPA rewrites
- Frontend `.env.example` documenting `VITE_BACKEND_URL`
- GitHub Actions CI workflow for frontend lint + type-check on every PR
- `CHANGELOG.md`, `CONTRIBUTING.md`, `SECURITY.md` standard repository docs
- `CODE_OF_CONDUCT.md` for open-source community standards
- `frontend/.nvmrc` pinning Node 22 for consistent local and CI environments
- `docs/ARCHITECTURE.md` prose companion to the architecture diagram
- `docs/API.md` WebSocket protocol and REST endpoint reference
- `docs/DEPLOYMENT.md` step-by-step guide for Vercel + Render setup
- `docs/LOCAL_DEV.md` guide for running the full stack locally
- `docs/DEMO.md` walkthrough of the demo home and fault simulation keys

### Changed
- Root `vercel.json` promoted from stub (git-deploy disabled) to full SPA config
- `frontend/deploy/vercel.json` content merged into root; `frontend/deploy/` kept for reference
- `vite.config.ts` — dev proxy settings documented with inline comments
- Backend `vercel.json` comment updated clarifying it only suppresses git-triggered builds

### Fixed
- CSP `media-src` now includes `https://procasto.vercel.app` so the demo film plays from the hosted URL
- `.gitignore` — added `.vercel/` at the root level (was only listed under `frontend/`)

---

## [1.0.0] — 2026-11-01

### Added
- Initial public release for Samsung PRISM Generative AI Hackathon (3rd edition, Theme 4)
- Streaming live RAG pipeline with sub-200 ms head-start (pre-fetch before the user finishes speaking)
- ChromaDB vector database with Samsung appliance fault-code manuals (AR12, DV90T, WW90T)
- Three parallel diagnosis agents with consensus fix proposal
- SmartThings OAuth integration for real device state
- Supabase authentication (email / password, magic link)
- Demo simulated home: washer, dryer, AC with 5 injected fault codes
- "Under the Hood" observability panel: timeline, clause extractor, agent memory
- Replay mode with interrupt-and-resume
- Alexa adapter (custom skill endpoint)
- Render Docker deployment with embedded FastEmbed model
- Hugging Face Spaces config (SDK: docker)
- Vercel frontend deployment at procasto.vercel.app
