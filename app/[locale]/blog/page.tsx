import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';
import RevealOnScroll from '../RevealOnScroll';
import type { Metadata } from 'next';
import { allBlogPosts } from '@/lib/blogData';
import { 
  ArrowRight, BookOpen, Clock, Calendar, Sparkles, 
  ArrowUpRight, Mail, Layers
} from 'lucide-react';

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
  robots: {
    index: true,
    follow: true,
  },
};

export default async function BlogPage({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params;

  const featuredPost = allBlogPosts.find((p) => p.featured) || allBlogPosts[0];
  const gridPosts = allBlogPosts.filter((p) => p.id !== featuredPost.id);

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
    <div className={styles.container}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebPage) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />

      {/* Atmospheric Glows */}
      <div className={styles.bgGlow1} />
      <div className={styles.bgGlow2} />
      <div className={styles.gridPattern} />

      {/* 🚀 HERO SECTION */}
      <section className={styles.heroSection}>
        {/* 🧭 BREADCRUMB NAVIGATION */}
        <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
          <Link href="/">Home</Link>
          <span className={styles.breadcrumbSep}>›</span>
          <span className={styles.breadcrumbCurrent}>Blog & Insights</span>
        </nav>

        <RevealOnScroll>
          <div className={styles.heroEyebrowPill}>
            <Sparkles size={14} className={styles.badgeIcon} />
            <span>Development & Marketing Intel</span>
          </div>

          <h1 className={styles.heroTitle}>
            The <span className={styles.heroGradient}>ZAVIROQ</span> Journal
          </h1>

          <p className={styles.heroSubtitle}>
            Deep technical dives, algorithmic search frameworks, and architectural insights from the engineers and growth directors scaling global brands.
          </p>
        </RevealOnScroll>
      </section>

      {/* ⭐ FEATURED SPOTLIGHT ARTICLE */}
      {featuredPost && (
        <section className={styles.featuredSection}>
          <RevealOnScroll>
            <div className={styles.featuredCard}>
              <div className={styles.featuredImgWrapper}>
                <Image 
                  src={featuredPost.image} 
                  alt={featuredPost.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className={styles.featuredImage}
                  unoptimized={Boolean(featuredPost.image?.startsWith('http') || featuredPost.image?.startsWith('data:'))}
                />
                <div className={styles.featuredCategoryBadge}>
                  <BookOpen size={13} />
                  <span>Featured {featuredPost.category}</span>
                </div>
              </div>

              <div className={styles.featuredContent}>
                <div className={styles.featuredMetaRow}>
                  <span className={styles.metaItem}>
                    <Calendar size={14} />
                    {featuredPost.date}
                  </span>
                  <span className={styles.metaDot}>•</span>
                  <span className={styles.metaItem}>
                    <Clock size={14} />
                    {featuredPost.readTime}
                  </span>
                </div>

                <h2 className={styles.featuredTitle}>
                  <Link href={`/blog/${featuredPost.slug}`}>
                    {featuredPost.title}
                  </Link>
                </h2>

                <p className={styles.featuredExcerpt}>
                  {featuredPost.excerpt}
                </p>

                <div className={styles.featuredFooter}>
                  <div className={styles.authorBox}>
                    <div className={styles.authorAvatarCircle}>
                      {featuredPost.authorAvatar || 'Z'}
                    </div>
                    <div className={styles.authorDetails}>
                      <span className={styles.authorName}>{featuredPost.author}</span>
                      <span className={styles.authorRole}>{featuredPost.authorRole || 'Author'}</span>
                    </div>
                  </div>

                  <Link href={`/blog/${featuredPost.slug}`} className={styles.featuredReadBtn}>
                    <span>Read Case Study</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </section>
      )}

      {/* 📰 MAIN ARTICLES GRID */}
      <section className={styles.articlesSection}>
        <div className={styles.sectionHeaderRow}>
          <div className={styles.sectionHeaderLeft}>
            <div className={styles.sectionSubPill}>
              <Layers size={13} />
              <span>Curated Intelligence</span>
            </div>
            <h2 className={styles.sectionTitle}>Latest Intelligence Reports</h2>
          </div>
          <p className={styles.sectionDesc}>
            Evidence-backed case studies, performance benchmarks, and growth playbooks.
          </p>
        </div>

        <div className={styles.articlesGrid}>
          {gridPosts.map((post, index) => (
            <RevealOnScroll key={post.id} delay={(index % 3) * 100}>
              <article className={styles.postCard}>
                <div className={styles.postImgWrapper}>
                  <Image 
                    src={post.image} 
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className={styles.postImage}
                    unoptimized={Boolean(post.image?.startsWith('http') || post.image?.startsWith('data:'))}
                  />
                  <span className={styles.postCategoryBadge}>{post.category}</span>
                </div>

                <div className={styles.postBody}>
                  <div className={styles.postMetaRow}>
                    <span className={styles.postMetaItem}>
                      <Calendar size={13} />
                      {post.date}
                    </span>
                    <span className={styles.postMetaDot}>•</span>
                    <span className={styles.postMetaItem}>
                      <Clock size={13} />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className={styles.postTitle}>
                    <Link href={`/blog/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h3>

                  <p className={styles.postExcerpt}>
                    {post.excerpt}
                  </p>

                  <div className={styles.postFooter}>
                    <div className={styles.postAuthor}>
                      <div className={styles.postAuthorAvatar}>
                        {post.authorAvatar || 'Z'}
                      </div>
                      <span className={styles.postAuthorName}>{post.author}</span>
                    </div>

                    <Link href={`/blog/${post.slug}`} className={styles.postLinkArrow} aria-label={`Read ${post.title}`}>
                      <ArrowUpRight size={18} />
                    </Link>
                  </div>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* ✉️ NEWSLETTER CTA */}
      <section className={styles.newsletterSection}>
        <RevealOnScroll>
          <div className={styles.newsletterCard}>
            <div className={styles.nlVisualCol}>
              <div className={styles.nlIconContainer}>
                <Mail size={36} className={styles.mailSvg} />
              </div>
            </div>

            <div className={styles.nlTextCol}>
              <span className={styles.nlEyebrow}>WEEKLY STRATEGY BRIEF</span>
              <h2 className={styles.nlHeading}>Subscribe to the Zaviroq Data Stream</h2>
              <p className={styles.nlSubtext}>
                Get actionable growth frameworks, next-generation web engineering breakdowns, and conversion data sent straight to your inbox.
              </p>
              
              <div className={styles.nlForm}>
                <input 
                  type="email" 
                  placeholder="Enter your corporate email address..." 
                  className={styles.nlInput} 
                />
                <button type="button" className={styles.nlSubmitBtn}>
                  <span>Subscribe Now</span>
                  <ArrowRight size={16} />
                </button>
              </div>
              <span className={styles.nlDisclaimer}>Zero spam. Unsubscribe with 1-click anytime.</span>
            </div>
          </div>
        </RevealOnScroll>
      </section>
    </div>
  );
}
