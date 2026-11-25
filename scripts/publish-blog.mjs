#!/usr/bin/env node
/**
 * Publish a blog post JSON (made with content-drafts/blog-master-prompt.md) to the live site.
 *
 *   node scripts/publish-blog.mjs content-drafts/blog/<slug>.json            # dry run: validate only
 *   node scripts/publish-blog.mjs content-drafts/blog/<slug>.json --publish  # log in and publish
 *
 * Reads ADMIN_USERNAME and ADMIN_PASSWORD from .env.local (never hard-code them).
 * Optional: SITE_URL=http://localhost:3000 to publish to a local dev server instead.
 */
import fs from 'node:fs';
import path from 'node:path';

const [file, flag] = process.argv.slice(2);
if (!file) {
  console.error('Usage: node scripts/publish-blog.mjs <post.json> [--publish]');
  process.exit(1);
}

// Load .env.local without extra dependencies
const envPath = path.resolve('.env.local');
const env = fs.existsSync(envPath)
  ? Object.fromEntries(
      fs.readFileSync(envPath, 'utf8').split(/\r?\n/).filter((l) => /^[A-Z_]+=/.test(l))
        .map((l) => { const i = l.indexOf('='); return [l.slice(0, i), l.slice(i + 1).replace(/^"|"$/g, '')]; })
    )
  : {};
const SITE = (process.env.SITE_URL || 'https://www.zaviroq.com').replace(/\/$/, '');

// ── Validate ──
const post = JSON.parse(fs.readFileSync(file, 'utf8'));
const problems = [];
const words = [post.lead, ...(post.sections || []).flatMap((s) => [...(s.content || []), ...(s.bullets || []).map((b) => `${b.title} ${b.desc}`)])]
  .join(' ').split(/\s+/).filter(Boolean).length;
if (!post.title || post.title.length > 60) problems.push(`title must be 1–60 chars (now ${post.title?.length || 0})`);
if (!post.excerpt || post.excerpt.length < 120 || post.excerpt.length > 160) problems.push(`excerpt should be 120–160 chars (now ${post.excerpt?.length || 0})`);
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(post.slug || '')) problems.push('slug must be lowercase-with-hyphens');
if (!Array.isArray(post.sections) || post.sections.length < 4) problems.push('needs at least 4 sections');
if (!(post.sections || []).some((s) => /frequently asked/i.test(s.heading))) problems.push('missing "Frequently asked questions" section');
if (words < 900) problems.push(`only ${words} words; aim for 1,200+`);
// Service links are added automatically from tags (lib/blogServiceLinks.ts), so check the tags
const LINK_TAGS = /local seo|^seo$|seo audit|google ads|meta ads|website design|custom website|ai automation|social media|hotels|lead generation/i;
const links = (post.tags || []).filter((t) => LINK_TAGS.test(t));
if (links.length < 2) problems.push('needs at least 2 tags that map to service pages (see the prompt tag list)');
if (/\/services\//.test(JSON.stringify(post.sections || []))) problems.push('remove URLs from the text; services are linked automatically');
if (/guarantee(d)? (#?1|first|top|rank)/i.test(JSON.stringify(post))) problems.push('contains a ranking guarantee; remove it');

console.log(`Post: ${post.title}\nSlug: ${post.slug}\nWords: ~${words} | Sections: ${post.sections?.length || 0} | Service tags: ${links.length}`);
if (problems.length) {
  console.log('\nFix before publishing:\n- ' + problems.join('\n- '));
  process.exit(1);
}
console.log('Checks passed.');
if (flag !== '--publish') {
  console.log(`\nDry run only. To publish to ${SITE}, add --publish`);
  process.exit(0);
}

// ── Publish ──
const username = env.ADMIN_USERNAME || process.env.ADMIN_USERNAME;
const password = env.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD;
if (!username || !password) {
  console.error('ADMIN_USERNAME / ADMIN_PASSWORD not found in .env.local');
  process.exit(1);
}

const login = await fetch(`${SITE}/api/admin/login`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ username, password }),
});
if (!login.ok) {
  console.error(`Login failed (HTTP ${login.status}). Check your admin credentials.`);
  process.exit(1);
}
const cookie = (login.headers.get('set-cookie') || '').split(';')[0];

const res = await fetch(`${SITE}/api/admin/blog`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Cookie: cookie },
  body: JSON.stringify(post),
});
const out = await res.json().catch(() => ({}));
if (!res.ok || !out.success) {
  console.error(`Publish failed (HTTP ${res.status}): ${out.error || 'unknown error'}`);
  process.exit(1);
}
console.log(`Published: ${SITE}/blog/${out.post?.slug || post.slug}`);
