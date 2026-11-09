import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';
import type { Metadata } from 'next';
import { getBlogPostBySlug, allBlogPosts } from '@/lib/blogData';
import { ArrowLeft, Calendar, Clock, Sparkles } from 'lucide-react';

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: 'Post Not Found | Zaviroq Journal',
    };
  }

  return {
    title: `${post.title} | Zaviroq Journal`,
    description: post.excerpt,
    alternates: {
      canonical: `https://www.zaviroq.com/blog/${post.slug}`,
    },
    openGraph: {
      title: `${post.title} | Zaviroq Journal`,
      description: post.excerpt,
      url: `https://www.zaviroq.com/blog/${post.slug}`,
      siteName: 'Zaviroq',
      locale: 'en_IN',
      type: 'article',
      images: [{ url: post.image?.startsWith('http') ? post.image : `https://www.zaviroq.com${post.image}` }],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { locale, slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return (
      <div className={styles.container}>
        <div className={styles.notFound}>
          <h1>Intelligence Report Not Found</h1>
          <p>The requested strategic report could not be found or has been archived.</p>
          <Link href="/blog" className={styles.backLink}>
            <ArrowLeft size={16} />
            <span>Return to Journal</span>
          </Link>
        </div>
      </div>
    );
  }

  // Schema.org BlogPosting
  const jsonLdArticle = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: post.image?.startsWith('http') ? post.image : `https://www.zaviroq.com${post.image}`,
    datePublished: post.date,
    author: {
      '@type': 'Organization',
      name: post.author || 'Zaviroq',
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
    <div className={styles.container}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArticle) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />

      <div className={styles.articleWrapper}>
        {/* 🧭 BREADCRUMB NAVIGATION */}
        <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
          <Link href="/">Home</Link>
          <span className={styles.breadcrumbSep}>›</span>
          <Link href="/blog">Blog</Link>
          <span className={styles.breadcrumbSep}>›</span>
          <span className={styles.breadcrumbCurrent}>{post.title}</span>
        </nav>

        <Link href="/blog" className={styles.backLink}>
          <ArrowLeft size={16} />
          <span>Back to All Reports</span>
        </Link>
        
        <header className={styles.articleHeader}>
          <div className={styles.meta}>
            <span className={styles.category}>{post.category}</span>
            <span className={styles.dot}>•</span>
            <span className={styles.metaItem}>
              <Calendar size={14} />
              {post.date}
            </span>
            <span className={styles.dot}>•</span>
            <span className={styles.metaItem}>
              <Clock size={14} />
              {post.readTime}
            </span>
          </div>
          
          <h1 className={styles.title}>{post.title}</h1>

          <div className={styles.authorRow}>
            <div className={styles.authorAvatar}>
              {post.authorAvatar || 'Z'}
            </div>
            <div className={styles.authorInfo}>
              <strong>{post.author}</strong>
              <span>{post.authorRole || 'Zaviroq Research & Growth Specialist'}</span>
            </div>
          </div>
        </header>

        <div className={styles.heroImage}>
          <Image 
            src={post.image} 
            alt={post.title}
            fill
            priority
            sizes="(max-width: 900px) 100vw, 900px"
            style={{ objectFit: 'cover' }}
            unoptimized={Boolean(post.image?.startsWith('http') || post.image?.startsWith('data:'))}
          />
        </div>

        <div className={styles.content}>
          <div className={styles.bodyContent}>
            {post.content.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className={styles.articleFooterCta}>
          <div className={styles.ctaCard}>
            <Sparkles size={24} className={styles.ctaIcon} />
            <div className={styles.ctaText}>
              <h3>Ready to scale your digital presence?</h3>
              <p>Schedule a strategic consultation with our growth architects to engineer your custom scaling roadmap.</p>
            </div>
            <Link href="/contact" className={styles.ctaBtn}>
              <span>Schedule Consultation</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
