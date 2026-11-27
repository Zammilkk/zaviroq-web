import React from 'react';
import type { Metadata } from 'next';
import { getLiveBlogPostsAsync } from '@/lib/blogData';
import BlogListingClient from './BlogListingClient';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'Blog & Digital Insights | The Zaviroq Journal',
  description: 'Deep technical dives, SEO frameworks, performance marketing strategies, and architectural insights from the Zaviroq team.',
  alternates: {
    canonical: 'https://www.zaviroq.com/blog',
  },
  openGraph: {
    title: 'Blog & Digital Insights | The Zaviroq Journal',
    description: 'Deep technical dives, SEO frameworks, performance marketing strategies, and architectural insights from the Zaviroq team.',
    url: 'https://www.zaviroq.com/blog',
    siteName: 'Zaviroq',
    locale: 'en_IN',
    type: 'website',
    images: [{ url: 'https://www.zaviroq.com/og-image.png' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog & Digital Insights | The Zaviroq Journal',
    description: 'Deep technical dives, SEO frameworks, performance marketing strategies, and architectural insights from the Zaviroq team.',
    images: ['https://www.zaviroq.com/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function BlogPage() {
  const allPosts = await getLiveBlogPostsAsync();
  const featuredPost = allPosts.find((p) => p.featured) || allPosts[0];
  const gridPosts = allPosts.filter((p) => p.id !== featuredPost?.id);

  // Schema.org CollectionPage + Breadcrumbs
  const jsonLdWebPage = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'The Zaviroq Journal | Digital Engineering & Growth Insights',
    url: 'https://www.zaviroq.com/blog',
    description: 'Technical insights, engineering frameworks, and data-driven marketing playbooks by Zaviroq.',
  };

  const jsonLdBreadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://www.zaviroq.com/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: 'https://www.zaviroq.com/blog',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebPage) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />
      <BlogListingClient 
        posts={gridPosts} 
        featuredPost={featuredPost} 
      />
    </>
  );
}
