// Merge blog drafts (content-drafts/blog/*.json) into data/blogPosts.json, which lib/blogData.ts loads.
// Skips slugs that already exist. Run validation first: node scripts/publish-blog.mjs <file>
// Usage: node scripts/add-blog-posts.mjs [file ...]   (no files = every draft in content-drafts/blog)
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const dataFile = path.join(root, 'data', 'blogPosts.json');
const draftDir = path.join(root, 'content-drafts', 'blog');

const DEFAULT_IMAGE = '/assets/images/digital-marketing-laptop-3d.png';
const imageByCategory = {
  'Web Design': '/assets/images/service-web-dev-card.png',
  SEO: '/assets/images/service-seo-card.png',
  'Paid Ads': '/assets/images/service-performance-card.png',
  'Social Media': '/assets/images/service-branding-card.png',
  'E-commerce': '/assets/images/service-ecommerce-card.png',
  'Digital Marketing': '/assets/images/digital-marketing-funnel-3d.png',
};

const author = {
  author: 'Muzammil Zammil',
  authorRole: 'Founder & Digital Strategist at Zaviroq',
  authorAvatar: '/assets/images/zaviroq-founder.png',
  authorBio:
    'Muzammil is a digital marketing expert with over 5 years of experience in SEO, performance marketing, and business growth strategies. He helps brands build a strong and profitable online presence.',
};

const existing = fs.existsSync(dataFile) ? JSON.parse(fs.readFileSync(dataFile, 'utf8')) : [];
const files = process.argv.slice(2).length
  ? process.argv.slice(2)
  : fs.readdirSync(draftDir).filter((f) => f.endsWith('.json')).sort().map((f) => path.join(draftDir, f));

const date = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
let nextId = existing.length + 9; // post-1..post-8 live in lib/blogData.ts
const added = [];

for (const file of files) {
  const draft = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (existing.some((p) => p.slug === draft.slug) || added.some((p) => p.slug === draft.slug)) {
    console.log('skip (exists): ' + draft.slug);
    continue;
  }
  const image = !draft.image || draft.image === DEFAULT_IMAGE ? imageByCategory[draft.category] || DEFAULT_IMAGE : draft.image;
  added.push({ id: 'post-' + nextId++, ...draft, date, ...author, image, featured: false });
  console.log('added: ' + draft.slug);
}

fs.writeFileSync(dataFile, JSON.stringify([...added.reverse(), ...existing], null, 2) + '\n');
console.log(`${added.length} added, ${existing.length + added.length} total in data/blogPosts.json`);
