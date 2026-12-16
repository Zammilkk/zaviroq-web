<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Hosting, data and deploys (read first)

This site is hosted on **Cloudflare Workers** (via `@opennextjs/cloudflare`), not Vercel, and uses the **Supabase project `xsoycjalskziznvzpddh`** for all data. Every push to `main` auto-deploys to www.zaviroq.com. Before changing anything about deploys, env vars, data loading, file reads and writes, or dependencies, read [CLOUDFLARE_DEPLOY.md](CLOUDFLARE_DEPLOY.md). In particular, there is **no filesystem at runtime**, so never use `fs` to read or write data in production code.
