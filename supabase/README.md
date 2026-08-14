# BioEvidence AI Supabase Setup

Run these migrations in the Supabase SQL Editor before testing account pages or
live QA:

1. `migrations/202608130001_auth_workspace.sql`
2. `migrations/202608130002_live_qa_jobs.sql`

Required project settings:

- Authentication > URL Configuration > Site URL: your deployed BioEvidence URL.
- Authentication > URL Configuration > Redirect URLs:
  - `http://localhost:3000/auth/callback`
  - `http://localhost:3021/auth/callback`
  - `http://localhost:3022/auth/callback`
  - your Vercel preview URL with `/auth/callback`
  - your production URL with `/auth/callback`
- Authentication > Providers > Google: enable after creating a Google OAuth client.

Google OAuth callback URL:

`https://nglgyeseveayrrhflrxd.supabase.co/auth/v1/callback`

Live QA requires these server-only environment variables in Vercel:

- `SUPABASE_SERVICE_ROLE_KEY`
- `LIVE_QA_WORKER_SECRET`

Use the same `LIVE_QA_WORKER_SECRET` when starting the local worker. The worker
does not need the Supabase service role key because it talks to protected
BioEvidence worker endpoints.
