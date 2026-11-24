import type { BlogPost } from './blogData';

export interface ServiceLink {
  href: string;
  label: string;
}

/**
 * Maps blog topics to the service pages they should pass authority to.
 * Matched against each post's title, tags and category, so posts added
 * later from the admin panel get relevant links automatically.
 * Order matters: earlier rules win when a post matches several.
 */
const RULES: Array<{ match: RegExp; links: ServiceLink[] }> = [
  { match: /local seo|google maps|business profile/i, links: [{ href: '/services/seo/local-seo', label: 'Local SEO & Google Maps Ranking in Mangalore' }] },
  { match: /checklist|audit/i, links: [{ href: '/services/seo/seo-audit', label: 'SEO Audit Services' }] },
  { match: /\bseo\b|search engine|organic/i, links: [{ href: '/services/seo', label: 'SEO Services in Mangalore' }] },
  { match: /google ads|ppc|paid ads/i, links: [{ href: '/services/paid-advertising/google-ads', label: 'Google Ads Management' }] },
  { match: /meta ads|facebook|instagram ads/i, links: [{ href: '/services/paid-advertising/meta-ads', label: 'Meta (Facebook & Instagram) Ads' }] },
  { match: /hotel|resort|booking/i, links: [{ href: '/services/business-software/hotel-erp-system', label: 'Hotel & Resort ERP Software' }] },
  { match: /template|custom website/i, links: [{ href: '/services/website-development/custom-website-development', label: 'Custom Website Development' }] },
  { match: /website|web design/i, links: [{ href: '/services/website-design', label: 'Website Design Company in Mangalore' }] },
  { match: /\bai\b|automation|chatbot/i, links: [
    { href: '/services/ai-automation', label: 'AI Automation Services' },
    { href: '/services/ai-automation/workflow-automation', label: 'Workflow Automation' },
  ] },
  { match: /social media|instagram/i, links: [{ href: '/services/social-media-marketing', label: 'Social Media Marketing' }] },
  { match: /lead/i, links: [{ href: '/services/digital-marketing/lead-generation', label: 'Lead Generation Services' }] },
];

const DEFAULT_LINKS: ServiceLink[] = [
  { href: '/services/seo', label: 'SEO Services in Mangalore' },
  { href: '/services/website-design', label: 'Website Design Company in Mangalore' },
  { href: '/services/paid-advertising', label: 'PPC & Paid Advertising' },
];

export function getServiceLinksForPost(post: Pick<BlogPost, 'title' | 'tags' | 'category'>, max = 3): ServiceLink[] {
  const haystack = [post.title, post.category, ...(post.tags || [])].join(' ');
  const picked: ServiceLink[] = [];
  const seen = new Set<string>();
  const add = (l: ServiceLink) => {
    if (picked.length < max && !seen.has(l.href)) {
      seen.add(l.href);
      picked.push(l);
    }
  };
  for (const rule of RULES) {
    if (rule.match.test(haystack)) rule.links.forEach(add);
  }
  DEFAULT_LINKS.forEach(add);
  return picked;
}
