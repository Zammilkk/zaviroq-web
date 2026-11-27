'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { 
  Calendar, Clock, ArrowUpRight, Share2, 
  Check, Copy, Target, Search, FileText, Globe, Shield, 
  Quote, ArrowLeft, Bookmark, List
} from 'lucide-react';
import type { BlogPost } from '@/lib/blogData';
import { getServiceLinksForPost } from '@/lib/blogServiceLinks';
import styles from './BlogDetail.module.css';

interface BlogDetailClientProps {
  post: BlogPost;
  relatedPosts: BlogPost[];
  latestPosts: BlogPost[];
}

export default function BlogDetailClient({ post, relatedPosts, latestPosts }: BlogDetailClientProps) {
  const [readingProgress, setReadingProgress] = useState(0);
  const [activeSectionId, setActiveSectionId] = useState<string>(post.sections?.[0]?.id || '');
  const [copied, setCopied] = useState(false);

  // Track scroll position for reading progress and active TOC section
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = Math.min(100, Math.max(0, Math.round((window.scrollY / totalHeight) * 100)));
        setReadingProgress(progress);
      }

      // Check which section is in view
      if (post.sections && post.sections.length > 0) {
        for (let i = post.sections.length - 1; i >= 0; i--) {
          const section = post.sections[i];
          const el = document.getElementById(section.id);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= 200) {
              setActiveSectionId(section.id);
              break;
            }
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [post.sections]);

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const currentUrl = typeof window !== 'undefined' ? window.location.href : `https://www.zaviroq.com/blog/${post.slug}`;
  const shareText = encodeURIComponent(`${post.title} | Zaviroq Insights`);

  const shareLinks = {
    whatsapp: `https://api.whatsapp.com/send?text=${shareText}%20${encodeURIComponent(currentUrl)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`,
    x: `https://twitter.com/intent/tweet?text=${shareText}&url=${encodeURIComponent(currentUrl)}`,
  };

  const getBulletIcon = (title: string) => {
    const t = title.toLowerCase();
    if (t.includes('keyword') || t.includes('search')) return <Search size={18} className={styles.bulletIcon} />;
    if (t.includes('content') || t.includes('quality')) return <FileText size={18} className={styles.bulletIcon} />;
    if (t.includes('structure') || t.includes('website')) return <Globe size={18} className={styles.bulletIcon} />;
    return <Shield size={18} className={styles.bulletIcon} />;
  };

  return (
    <div className={styles.wrapper}>
      {/* 🧭 STICKY READING PROGRESS HEADER BAR */}
      <div className={styles.stickyProgressNav}>
        <div className={styles.progressNavContainer}>
          <nav aria-label="Breadcrumb" className={styles.miniBreadcrumb}>
            <Link href="/">Home</Link>
            <span className={styles.breadcrumbDivider}>›</span>
            <Link href="/blog">Blog</Link>
            <span className={styles.breadcrumbDivider}>›</span>
            <span className={styles.breadcrumbCategory}>{post.category}</span>
            <span className={styles.breadcrumbDivider}>›</span>
            <span className={styles.breadcrumbTitle}>{post.title}</span>
          </nav>

          <div className={styles.progressTracker}>
            <span className={styles.progressLabel}>Reading Progress</span>
            <div className={styles.progressBarWrapper}>
              <div 
                className={styles.progressBarFill} 
                style={{ width: `${readingProgress}%` }}
              />
            </div>
            <span className={styles.progressPercent}>{readingProgress}%</span>
            <span className={styles.readTimeBadge}>
              <Clock size={13} />
              {post.readTime}
            </span>
          </div>
        </div>
      </div>

      <div className={styles.mainContainer}>
        {/* 📰 ARTICLE HEADER */}
        <header className={styles.articleHeader}>
          <motion.div 
            className={styles.headerMetaRow}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <span className={styles.categoryBadge}>{post.category}</span>
            <span className={styles.metaDividerDot}>•</span>
            <span className={styles.dateMeta}>
              <Calendar size={14} />
              {post.date}
            </span>
            <span className={styles.metaDividerDot}>•</span>
            <span className={styles.timeMeta}>
              <Clock size={14} />
              {post.readTime}
            </span>
          </motion.div>

          <motion.h1 
            className={styles.articleTitle}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {post.title}
          </motion.h1>

          {post.lead && (
            <motion.p 
              className={styles.articleLead}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              {post.lead}
            </motion.p>
          )}

          {/* AUTHOR & SOCIAL SHARE BAR */}
          <motion.div 
            className={styles.authorShareRow}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className={styles.authorInfo}>
              <div className={styles.authorAvatarBox}>
                <Image
                  src={post.authorAvatar || '/assets/images/zaviroq-founder.png'}
                  alt={post.author}
                  width={46}
                  height={46}
                  className={styles.authorAvatar}
                />
              </div>
              <div className={styles.authorDetails}>
                <span className={styles.authorName}>{post.author}</span>
                <span className={styles.authorRole}>{post.authorRole || 'Founder & Digital Strategist at Zaviroq'}</span>
              </div>
            </div>

            <div className={styles.socialShareBox}>
              <span className={styles.shareText}>Share this article</span>
              <div className={styles.shareButtons}>
                <a 
                  href={shareLinks.whatsapp} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className={styles.shareBtn} 
                  aria-label="Share on WhatsApp"
                >
                  <span className={styles.shareIconWa}>WA</span>
                </a>
                <a 
                  href={shareLinks.facebook} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className={styles.shareBtn} 
                  aria-label="Share on Facebook"
                >
                  <span className={styles.shareIconFb}>f</span>
                </a>
                <a 
                  href={shareLinks.linkedin} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className={styles.shareBtn} 
                  aria-label="Share on LinkedIn"
                >
                  <span className={styles.shareIconIn}>in</span>
                </a>
                <button 
                  type="button" 
                  onClick={handleCopyLink} 
                  className={styles.shareBtn}
                  aria-label="Copy Link"
                  title={copied ? 'Link Copied!' : 'Copy Link'}
                >
                  {copied ? <Check size={15} color="#10B981" /> : <Copy size={15} />}
                </button>
              </div>
            </div>
          </motion.div>
        </header>

        {/* 🖼️ FEATURED HERO IMAGE */}
        <motion.div 
          className={styles.featuredImageWrapper}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.25 }}
        >
          <div className={styles.featuredImageContainer}>
            <Image
              src={post.image}
              alt={post.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 1600px"
              quality={95}
              unoptimized={Boolean(post.image?.includes('supabase.co') || post.image?.startsWith('http'))}
              className={styles.featuredHeroImg}
              priority
            />
          </div>
        </motion.div>

        {/* 📖 TWO-COLUMN CONTENT + STICKY SIDEBAR */}
        <div className={styles.contentLayout}>
          {/* LEFT: MAIN ARTICLE CONTENT */}
          <article className={styles.articleBody}>
            {post.sections && post.sections.length > 0 ? (
              post.sections.map((section, idx) => (
                <section key={section.id} id={section.id} className={styles.articleSection}>
                  <h2 className={styles.sectionHeading}>
                    <span className={styles.headingAccentBar}>|</span>
                    {section.heading}
                  </h2>

                  {section.content.map((p, pIdx) => (
                    <p key={pIdx} className={styles.paragraph}>{p}</p>
                  ))}

                  {/* VISUAL CALLOUT FEATURE (e.g. for Key SEO Strategies) */}
                  {section.bullets && section.bullets.length > 0 && (
                    <div className={styles.featureCalloutBox}>
                      <div className={styles.calloutVisualLeft}>
                        <div className={styles.dartboardGraphic}>
                          <Target size={72} className={styles.dartboardSvg} />
                          <div className={styles.targetPulseRing} />
                        </div>
                      </div>

                      <div className={styles.calloutBulletsRight}>
                        {section.bullets.map((bullet, bIdx) => (
                          <div key={bIdx} className={styles.bulletItem}>
                            <div className={styles.bulletIconWrap}>
                              {getBulletIcon(bullet.title)}
                            </div>
                            <div className={styles.bulletText}>
                              <strong className={styles.bulletTitle}>{bullet.title}</strong>
                              <p className={styles.bulletDesc}>{bullet.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* PULL QUOTE */}
                  {section.quote && (
                    <div className={styles.quoteBlock}>
                      <div className={styles.quoteIconBox}>
                        <Quote size={24} className={styles.quoteIcon} />
                      </div>
                      <blockquote className={styles.quoteText}>
                        “{section.quote}”
                      </blockquote>
                    </div>
                  )}
                </section>
              ))
            ) : (
              post.content.map((p, i) => (
                <p key={i} className={styles.paragraph}>{p}</p>
              ))
            )}

            {/* TAGS & SHARE BAR */}
            <div className={styles.tagsShareSection}>
              <div className={styles.tagsContainer}>
                <span className={styles.tagsLabel}>Tags:</span>
                <div className={styles.tagsList}>
                  {post.tags.map((tag) => (
                    <span key={tag} className={styles.tagPill}>
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className={styles.bottomShareBox}>
                <span className={styles.bottomShareLabel}>Share:</span>
                <div className={styles.shareButtons}>
                  <a href={shareLinks.whatsapp} target="_blank" rel="noopener noreferrer" className={styles.shareBtn}>
                    <span className={styles.shareIconWa}>WA</span>
                  </a>
                  <a href={shareLinks.facebook} target="_blank" rel="noopener noreferrer" className={styles.shareBtn}>
                    <span className={styles.shareIconFb}>f</span>
                  </a>
                  <a href={shareLinks.linkedin} target="_blank" rel="noopener noreferrer" className={styles.shareBtn}>
                    <span className={styles.shareIconIn}>in</span>
                  </a>
                  <button type="button" onClick={handleCopyLink} className={styles.shareBtn} title="Copy link">
                    {copied ? <Check size={15} color="#10B981" /> : <Copy size={15} />}
                  </button>
                </div>
              </div>
            </div>

            {/* RELATED SERVICES: internal links from the article to service pages */}
            <nav className={styles.relatedServices} aria-label="Related services">
              <h2 className={styles.relatedServicesTitle}>Related Services</h2>
              <ul className={styles.relatedServicesList}>
                {getServiceLinksForPost(post).map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={styles.relatedServicesLink}>
                      <span>{link.label}</span>
                      <ArrowUpRight size={15} />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* ABOUT THE AUTHOR BOX */}
            <div className={styles.authorBioCard}>
              <div className={styles.authorBioAvatarCol}>
                <div className={styles.authorBioAvatarWrap}>
                  <Image
                    src={post.authorAvatar || '/assets/images/zaviroq-founder.png'}
                    alt={post.author}
                    width={64}
                    height={64}
                    className={styles.authorBioAvatar}
                  />
                </div>
              </div>
              <div className={styles.authorBioContent}>
                <span className={styles.authorBioEyebrow}>About the Author</span>
                <h3 className={styles.authorBioName}>{post.author}</h3>
                <span className={styles.authorBioRole}>{post.authorRole || 'Founder & Digital Strategist at Zaviroq'}</span>
                <p className={styles.authorBioText}>
                  {post.authorBio || 'Muzammil is a digital marketing expert with over 5 years of experience in SEO, performance marketing, and business growth strategies. He helps brands build a strong and profitable online presence.'}
                </p>
              </div>
            </div>
          </article>

          {/* RIGHT: STICKY SIDEBAR */}
          <aside className={styles.sidebar}>
            <div className={styles.stickySidebarContent}>
              {/* 📑 TABLE OF CONTENTS */}
              {post.sections && post.sections.length > 0 && (
                <div className={styles.sidebarCard}>
                  <div className={styles.tocHeader}>
                    <List size={18} className={styles.tocIcon} />
                    <h4>Table of Contents</h4>
                  </div>
                  <nav className={styles.tocNav}>
                    {post.sections.map((section) => (
                      <a
                        key={section.id}
                        href={`#${section.id}`}
                        className={`${styles.tocLink} ${activeSectionId === section.id ? styles.activeTocLink : ''}`}
                      >
                        <span className={styles.tocBullet} />
                        <span>{section.heading}</span>
                      </a>
                    ))}
                  </nav>
                </div>
              )}

              {/* 🚀 ZAVIROQ CONVERSION CARD */}
              <div className={styles.conversionCard}>
                <div className={styles.conversionLogoRow}>
                  <div className={styles.conversionZLogo}>Z</div>
                  <span className={styles.conversionBrand}>Zaviroq</span>
                </div>
                <h3 className={styles.conversionTitle}>
                  Grow Your Business Online
                </h3>
                <p className={styles.conversionSubtitle}>
                  Get expert SEO, website and digital marketing solutions from Zaviroq.
                </p>
                <Link href="/contact" className={styles.conversionBtn}>
                  <span>Let’s Plan Your Growth</span>
                  <ArrowUpRight size={16} />
                </Link>
              </div>

              {/* 📰 LATEST ARTICLES WIDGET */}
              {latestPosts.length > 0 && (
                <div className={styles.sidebarCard}>
                  <h4 className={styles.latestArticlesHeader}>Latest Articles</h4>
                  <div className={styles.latestList}>
                    {latestPosts.map((latest) => (
                      <Link key={latest.id} href={`/blog/${latest.slug}`} className={styles.latestItem}>
                        <div className={styles.latestImgContainer}>
                          <Image
                            src={latest.image}
                            alt={latest.title}
                            fill
                            sizes="144px"
                            quality={95}
                            unoptimized={Boolean(latest.image?.includes('supabase.co') || latest.image?.startsWith('http'))}
                            className={styles.latestImg}
                          />
                        </div>
                        <div className={styles.latestDetails}>
                          <h5 className={styles.latestTitle}>{latest.title}</h5>
                          <span className={styles.latestDate}>{latest.date}</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>

        {/* 📚 RELATED ARTICLES SECTION */}
        {relatedPosts.length > 0 && (
          <section className={styles.relatedSection}>
            <div className={styles.relatedHeader}>
              <h3 className={styles.relatedTitle}>Related Articles</h3>
              <Link href="/blog" className={styles.viewAllLink}>
                <span>View All Articles</span>
                <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className={styles.relatedGrid}>
              {relatedPosts.map((related) => (
                <article key={related.id} className={styles.relatedCard}>
                  <Link href={`/blog/${related.slug}`} className={styles.relatedImgLink}>
                    <div className={styles.relatedImgContainer}>
                      <Image
                        src={related.image}
                        alt={related.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                        quality={95}
                        unoptimized={Boolean(related.image?.includes('supabase.co') || related.image?.startsWith('http'))}
                        className={styles.relatedImg}
                      />
                    </div>
                  </Link>

                  <div className={styles.relatedCardBody}>
                    <span className={styles.relatedCategoryBadge}>{related.category}</span>
                    <h4 className={styles.relatedCardTitle}>
                      <Link href={`/blog/${related.slug}`}>{related.title}</Link>
                    </h4>
                    <div className={styles.relatedMeta}>
                      <span>{related.date}</span>
                      <span>·</span>
                      <span>{related.readTime}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
