# BioEvidence AI

BioEvidence AI is an evidence-grounded biomedical question-answering workspace
with account access, PubMed-linked evidence review, and a live QA job pipeline.

The site supports a live `/ask` workflow backed by Supabase jobs/events, plus
saved BioGen answer examples, official shared-task metrics, docs, and account
surfaces for access requests, profiles, usage, and settings.

## Product Surfaces

- Live answer workspace at `/ask`.
- Supabase-backed auth, request access, profile, usage, and settings pages.
- Realtime pipeline events for live QA jobs.
- Local Python worker scaffold for running the retrieval/generation pipeline.
- Search-first examples for the 30 official Task B questions.
- Five public system outputs from the submitted TREC BioGen runs.
- PubMed-linked citation chips for generated answer sentences.
- Official answer-quality and citation-quality result tables.

## Live QA Architecture

Live QA is job-based:

1. A signed-in user submits a question on `/ask`.
2. `POST /api/live/jobs` creates a Supabase `qa_jobs` row.
3. A local or hosted worker claims pending work from
   `GET /api/live/worker/jobs/next`.
4. The worker writes `qa_events`, `qa_sources`, and the final answer through
   `PATCH /api/live/worker/jobs/:jobId`.
5. The browser listens to Supabase Realtime and updates the process trail,
   answer, and evidence list live.

The worker routes require `LIVE_QA_WORKER_SECRET`. The site uses
`SUPABASE_SERVICE_ROLE_KEY` only on the server so the browser never receives
pipeline credentials.

## Static Data and API

The examples still use saved TREC BioGen outputs. Optional server-side PubMed
requests supply article metadata and citation search without exposing
credentials to the browser.

The Next.js app reads:

- `data/shared-task/topics.json`
- `data/shared-task/system-a.jsonl`
- `data/shared-task/system-b.jsonl`
- `data/shared-task/system-c.jsonl`
- `data/shared-task/system-d.jsonl`
- `data/shared-task/system-e.jsonl`

The app exposes these serverless routes:

- `GET /api/health`
- `GET /api/systems`
- `GET /api/search?q=statin&systems=System%20A,System%20D`
- `GET /api/pubmed?pmids=12345678,23456789`
- `GET /api/cite?sentence=...&retmax=5`
- `GET /api/live/jobs`
- `POST /api/live/jobs`
- `GET /api/live/jobs/:jobId`
- `GET /api/live/worker/jobs/next`
- `PATCH /api/live/worker/jobs/:jobId`

The search and systems endpoints preserve the response shape used by the
original viewer. PubMed endpoints call the official NCBI E-utilities service.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Run the live worker after setting `LIVE_QA_WORKER_SECRET` and
`BIOEVIDENCE_BASE_URL`:

```bash
npm run worker:live
```

## Checks

```bash
npm run lint
npm run build
```

## Deployment

This repository is intended to deploy directly on Vercel.

Recommended Vercel settings:

- Framework preset: Next.js
- Root directory: repository root
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: Next.js default
- Environment variables: `NEXT_PUBLIC_SUPABASE_URL`,
  `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `NEXT_PUBLIC_SITE_URL`,
  `SUPABASE_SERVICE_ROLE_KEY`, `LIVE_QA_WORKER_SECRET`, `PUBMED_API_KEY`
  optional, `CONTACT_EMAIL` recommended, and `TOOL_NAME` optional

`vercel.json` enforces the Next.js framework preset and clears the legacy
`public` output-directory setting used by the original static viewer.

The app works without a PubMed API key, subject to NCBI's lower unauthenticated
request rate. Environment variables must be configured in Vercel, never
committed to this repository.

For production, merge the preview branch into `main` after reviewing the Vercel
preview deployment.
