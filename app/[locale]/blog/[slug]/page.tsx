import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getBlogPostBySlug, getLiveBlogPostBySlugAsync, getLiveBlogPostsAsync, allBlogPosts } from '@/lib/blogData';
import { routing } from '@/i18n/routing';
import BlogDetailClient from './BlogDetailClient';

export const dynamic = 'force-dynamic';
export const dynamicParams = true;
export const revalidate = 0;

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

// Keep titles inside Google's ~60-char display limit: add the brand only when it fits
function blogTitle(postTitle: string): string {
  const withBrand = `${postTitle} | Zaviroq`;
  return withBrand.length <= 60 ? withBrand : postTitle;
}

export async function generateStaticParams() {
  const posts = await getLiveBlogPostsAsync().catch(() => allBlogPosts);
  const effectivePosts = posts && posts.length > 0 ? posts : allBlogPosts;
  const params: { locale: string; slug: string }[] = [];
  for (const locale of routing.locales) {
    for (const post of effectivePosts) {
      if (post.slug) {
        params.push({ locale, slug: post.slug });
      }
    }
  }
  return params;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getLiveBlogPostBySlugAsync(slug) || getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: 'Article Not Found | Zaviroq',
    };
  }

  const imageUrl = post.image?.startsWith('http') 
    ? post.image 
    : `https://www.zaviroq.com${post.image}`;

  return {
    title: `${blogTitle(post.title)}`,
    description: post.excerpt,
    alternates: {
      canonical: `https://www.zaviroq.com/blog/${post.slug}`,
    },
    openGraph: {
      title: `${blogTitle(post.title)}`,
      description: post.excerpt,
      url: `https://www.zaviroq.com/blog/${post.slug}`,
      siteName: 'Zaviroq',
      locale: 'en_IN',
      type: 'article',
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${blogTitle(post.title)}`,
      description: post.excerpt,
      images: [imageUrl],
      creator: '@zaviroq',
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getLiveBlogPostBySlugAsync(slug) || getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const allPosts = await getLiveBlogPostsAsync();

  // Related posts from same category or general fallback
  const relatedPosts = allPosts
    .filter((p) => p.id !== post.id)
    .sort((a, b) => (a.category === post.category ? -1 : 1))
    .slice(0, 3);

  // Latest 3 posts for sticky sidebar
  const latestPosts = allPosts
    .filter((p) => p.id !== post.id)
    .slice(0, 3);

  const imageUrl = post.image?.startsWith('http') 
    ? post.image 
    : `https://www.zaviroq.com${post.image}`;

  // Schema.org BlogPosting
  const jsonLdArticle = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: imageUrl,
    datePublished: post.date,
    author: {
      '@type': 'Person',
      name: post.author || 'Muzammil Zammil',
      jobTitle: post.authorRole || 'Founder & Digital Strategist at Zaviroq',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Zaviroq',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.zaviroq.com/logo.png',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://www.zaviroq.com/blog/${post.slug}`,
    },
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
      {
        '@type': 'ListItem',
        position: 3,
        name: post.title,
        item: `https://www.zaviroq.com/blog/${post.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArticle) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />
      <BlogDetailClient 
        post={post}
        relatedPosts={relatedPosts}
        latestPosts={latestPosts}
      />
    </>
  );
}
