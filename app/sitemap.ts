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

  return allRoutes.map((path) => ({
    url: `${baseUrl}${path.startsWith('/') ? path : `/${path}`}`,
  }));
}
