# Hosting & infrastructure: read before changing deploy, data or env code

Current setup as of 2026-12-16. Vercel is **no longer used**.

## Overview

| Piece | Where | Notes |
|---|---|---|
| Code | GitHub `Zammilkk/zaviroq-web`, branch `main` | Production branch |
| Hosting | Cloudflare Workers, worker name `zaviroq`, account `7ebcbf542ac5d004c70255f558201eaf` | Next.js via `@opennextjs/cloudflare` |
| Domains | `www.zaviroq.com` (primary), `zaviroq.com` → 308 to www | Custom domains on the Worker; DNS on Cloudflare |
| Test URL | `https://zaviroq.zzammil289.workers.dev` | |
| Database / storage | Supabase project **`xsoycjalskziznvzpddh`** | Tables: `leads`, `homepage_content`, storage bucket `site-assets` |
| Email | Zoho (MX/TXT records in Cloudflare DNS) | Never delete MX/TXT records |

## Deploying

- **Automatic:** every push to `main` triggers Cloudflare Workers Builds (Linux), which runs
  `npx opennextjs-cloudflare build` and then `npx opennextjs-cloudflare deploy`. It is live in about 5 minutes.
  Watch it in the Cloudflare dashboard → Workers & Pages → zaviroq → Deployments.
- **Manual (from this PC):** `npm run deploy` (needs `npx wrangler login` as zzammil289@gmail.com).
- **Local test of the Cloudflare build:** `npm run preview` (http://localhost:8787).
- `npm run dev` still works for normal development.
- OpenNext is not fully supported on Windows. Builds work here, but CI (Linux) is the reference.

## Key files

- `wrangler.jsonc`: Worker config. It holds the bindings, custom domains and `keep_vars: true`.
  **Keep `keep_vars`**: without it, every deploy wipes variables set in the dashboard.
- `open-next.config.ts`: cache setup. R2 incremental cache, Durable Object tag cache (for
  `revalidatePath` after admin saves) and DO queue (for `export const revalidate = 300` ISR).
- `public/_headers`: long cache for `/_next/static/*`.

Bindings (do not rename): `ASSETS`, `IMAGES` (Cloudflare Images for `next/image`),
`NEXT_INC_CACHE_R2_BUCKET` → R2 bucket `zaviroq-opennext-cache`, `NEXT_CACHE_DO_QUEUE`,
`NEXT_TAG_CACHE_DO_SHARDED`, `WORKER_SELF_REFERENCE`.

## Environment variables (names only, never commit values)

Set in the Cloudflare dashboard → zaviroq → Settings → Variables and Secrets (runtime), and
the first four also as **Build variables** (Builds settings), because `NEXT_PUBLIC_*` values are inlined at build time:

- `NEXT_PUBLIC_SUPABASE_URL` = `https://xsoycjalskziznvzpddh.supabase.co`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_SECRET_KEY` (server only)
- `NEXT_PUBLIC_APP_URL` = `https://www.zaviroq.com`
- `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET` (admin login; runtime only)

Local values live in `.env.local` (git-ignored). **Warning:** a different Supabase project
(`nldcbsrm…`, "restaurant") belongs to another app. Do not point this site at it.

## Rules for code changes (Cloudflare Workers runtime)

1. **No filesystem at runtime.** `fs.readFileSync`, `fs.writeFileSync` and `process.cwd()` paths do not
   work in production. Read bundled data with a static import (`import data from '@/data/x.json'`).
   Save anything persistent to Supabase (DB or storage), never to local files.
2. **Supabase is the source of truth** for leads, CMS page content (`homepage_content` keys like
   `page:<key>`, `site_pages_bundle`, `site_seo_bundle`, `services_master_catalog`), blog
   content and uploads.
3. **Do not fake success.** If a save to Supabase fails, return an error (see
   `app/api/admin/leads/route.ts`).
4. **No `export const runtime = 'edge'`.** OpenNext does not support it; use the default Node runtime.
5. Middleware is `proxy.ts` (Next 16 Node middleware). It handles the admin API auth gate,
   www/https redirects, old-URL redirects and next-intl.
6. **Worker size limit:** the free plan allows 3 MiB gzipped (currently about 2.45 MiB). Avoid adding heavy
   server-side dependencies; check with `npx wrangler deploy --dry-run --outdir /tmp/x`.
7. Next.js is pinned at **16.5.1**, and `@opennextjs/cloudflare` needs `>=16.4.5`. Upgrade both together.

## Costs

Everything runs on free tiers: Workers Free (100k requests/day), R2 (10 GB), Cloudflare Images
(5,000 transformations/month) and Supabase Free. Workers Paid is $5/month if limits are exceeded.
