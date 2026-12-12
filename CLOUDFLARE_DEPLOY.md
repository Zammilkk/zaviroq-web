# Deploying zaviroq.com on Cloudflare Workers

The site runs on Cloudflare Workers through the `@opennextjs/cloudflare` adapter.
Config lives in `wrangler.jsonc` and `open-next.config.ts`.

## One-time setup (Cloudflare dashboard)

1. **R2 storage (page cache).** Go to **R2 Object Storage**, enable R2, and create a bucket
   named exactly `zaviroq-opennext-cache`. Cloudflare asks for a payment method to turn on
   R2, but the free tier (10 GB, 1M writes/month) is far more than this site uses.

2. **Connect GitHub.** Go to **Workers & Pages → Create → Import a repository**, pick
   `Zammilkk/zaviroq-web`, branch `main`, and set:
   - Project / Worker name: `zaviroq`. It must match `name` in `wrangler.jsonc`.
   - Build command: `npx opennextjs-cloudflare build`
   - Deploy command: `npx opennextjs-cloudflare deploy`

3. **Environment variables.** In the Worker's **Settings → Variables and Secrets**, add these
   values from `.env.local`/Vercel. Add them as **Build** variables too, because the
   `NEXT_PUBLIC_*` values are baked in at build time.
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
   - `NEXT_PUBLIC_APP_URL` (set to `https://www.zaviroq.com`)
   - `SUPABASE_SECRET_KEY` (type: Secret)
   - `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET` (type: Secret) if you used them on Vercel

4. **First deploy.** Push to `main` or click **Deploy**. Then check the
   `zaviroq.<your-subdomain>.workers.dev` URL: home page, a service page, a blog post,
   and the admin login.

5. **Switch the domain.** Only after step 4 works:
   - In **DNS** for zaviroq.com, delete the `www` and root (`@`) records that point to Vercel.
   - In the Worker's **Settings → Domains & Routes → Add → Custom domain**, add
     `www.zaviroq.com` and `zaviroq.com`. The root domain redirects to `www` in code (`proxy.ts`).

6. **Remove Vercel.** Disconnect the GitHub repo from the old Vercel project so it stops
   building.

## Local commands

- `npm run dev`: normal Next.js dev server.
- `npm run preview`: build for Cloudflare and run it locally in the Workers runtime.
- `npm run deploy`: build and deploy from your machine (needs `npx wrangler login`).

The adapter does not fully support Windows. If a local Cloudflare build fails on Windows,
use WSL or let Cloudflare's GitHub build (Linux) do it.

## Free plan limits worth knowing

- Workers Free: 100,000 requests/day, 3 MiB (gzipped) Worker size. Paid is $5/month for
  10M requests and 10 MiB.
- Cloudflare Images (`next/image`): 5,000 unique transformations/month free.
- Durable Objects (cache tags/queue): included on Free (SQLite-backed).
