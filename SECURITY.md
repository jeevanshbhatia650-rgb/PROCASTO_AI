# Security Policy

## Supported versions

| Version | Supported |
|---------|-----------|
| `main` (latest) | ✅ |
| Older commits | ❌ |

## Reporting a vulnerability

Please **do not** open a public GitHub issue for security vulnerabilities.

Instead, e-mail the maintainer at the address in the GitHub profile, or use
GitHub's private "Report a vulnerability" button on the Security tab.

Include:
- A clear description of the issue
- Steps to reproduce
- The potential impact
- Any suggested fix (optional but appreciated)

We aim to acknowledge reports within 48 hours and to publish a fix within 14 days
for confirmed vulnerabilities.

## Security design notes

- **No secrets on the client.** `GEMINI_API_KEY`, the Supabase service-role key, and
  the SmartThings client secret are only ever present in backend environment variables.
  The Supabase `SUPABASE_PUBLISHABLE_KEY` in `render.yaml` is intentionally public;
  row-level security (RLS) is enforced at the database level.
- **Token encryption.** SmartThings OAuth tokens are encrypted with Fernet
  (`TOKEN_ENCRYPTION_KEY`) before being stored in Supabase.
- **Rate limiting.** Per-visitor limits are keyed on the real client IP recorded by
  the reverse proxy; `TRUSTED_PROXY_HOPS` must be set correctly for this to work.
- **Content-Security-Policy.** The Vercel deployment sets a strict CSP that blocks
  inline scripts and limits `connect-src` to the Supabase project and the Render
  backend only.
