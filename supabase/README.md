# BioEvidence AI Supabase Setup

Run `migrations/202608130001_auth_workspace.sql` in the Supabase SQL Editor before testing account pages.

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
