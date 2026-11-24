import type { MetadataRoute } from 'next';
import { servicesMasterData } from '@/data/servicesMasterData';
import locationsConfigs from '@/data/locationsConfigs.json';
import { allBlogPosts } from '@/lib/blogData';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.zaviroq.com';

  // Core Pages
  const coreRoutes = [
    '',
    '/services',
    '/about',
    '/contact',
    '/portfolio',
    '/industries',
    '/privacy',
    '/terms',
    '/blog',
  ];

  // Blog Posts
  const blogRoutes = allBlogPosts.map((post) => `/blog/${post.slug}`);

  // 12 Parent Service Categories
  const parentServiceRoutes = servicesMasterData.map((c) => `/services/${c.slug}`);

  // Sub-services across all categories (excluding noindexed templates)
  const subServiceRoutes = servicesMasterData.flatMap((c) =>
    c.subservices
      .filter((s) => !s.noIndex)
      .map((s) => `/services/${c.slug}/${s.slug}`)
  );

  // Programmatic Location Pages
  const locationRoutes = (locationsConfigs as Array<{ slug: string }>).map(
    (loc) => `/location/${loc.slug}`
  );

  const allRoutes = [
    ...coreRoutes,
    ...blogRoutes,
    ...parentServiceRoutes,
    ...subServiceRoutes,
    ...locationRoutes,
  ];

  // Real last-modified dates for blog posts (from their publish date);
  // the blog index and homepage change whenever a new post goes live.
  const postDates = new Map<string, Date>();
  for (const post of allBlogPosts) {
    const parsed = new Date(post.date);
    if (Number.isNaN(parsed.getTime())) continue;
    // Pin to the calendar day in UTC so server timezone doesn't shift it
    const d = new Date(Date.UTC(parsed.getFullYear(), parsed.getMonth(), parsed.getDate()));
    postDates.set(`/blog/${post.slug}`, d);
  }
  const latestPost = [...postDates.values()].sort((a, b) => b.getTime() - a.getTime())[0];
  if (latestPost) {
    postDates.set('', latestPost);
    postDates.set('/blog', latestPost);
  }

  return allRoutes.map((path) => {
    const lastModified = postDates.get(path);
    return {
      url: path === '' ? `${baseUrl}/` : `${baseUrl}${path.startsWith('/') ? path : `/${path}`}`,
      ...(lastModified ? { lastModified } : {}),
    };
  });
}
