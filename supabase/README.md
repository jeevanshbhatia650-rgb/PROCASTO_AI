# Supabase

This directory holds Supabase database migrations for the PROCASTO project.

## Schema overview

The Supabase project stores:
- **User accounts** — managed by Supabase Auth
- **SmartThings tokens** — encrypted with `TOKEN_ENCRYPTION_KEY` before storage

Row-level security (RLS) is enforced: each user can only read and write their own rows.

## Applying migrations

```bash
# Install the Supabase CLI
npm i -g supabase

# Log in and link to the project
supabase login
supabase link --project-ref duaaijaftvrvkluhjxxo

# Push all migrations
supabase db push
```

## Connecting a new Supabase project

1. Create a project at [supabase.com](https://supabase.com)
2. Run `supabase db push` to apply migrations
3. Update `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` in `render.yaml`
4. Set `SUPABASE_SERVICE_ROLE_KEY` as a secret in Render (never commit this)
