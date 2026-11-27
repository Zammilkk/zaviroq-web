'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Calendar, Clock, ArrowUpRight, Mail, 
  ChevronLeft, ChevronRight, Sparkles, TrendingUp, Lightbulb, Laptop
} from 'lucide-react';
import type { BlogPost } from '@/lib/blogData';
import styles from './BlogListing.module.css';

interface BlogListingClientProps {
  posts: BlogPost[];
  featuredPost: BlogPost;
}

const CATEGORIES = [
  'All Posts',
  'Web Development',
  'SEO',
  'Digital Marketing',
  'AI & Automation',
  'Business Growth',
  'Industry Insights'
];

export default function BlogListingClient({ posts, featuredPost }: BlogListingClientProps) {
  const [selectedCategory, setSelectedCategory] = useState('All Posts');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'latest' | 'oldest'>('latest');
  const [currentPage, setCurrentPage] = useState(1);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const postsPerPage = 6;

  // Filter & sort logic
  const filteredPosts = useMemo(() => {
    let result = posts.filter((post) => {
      const matchesCategory = 
        selectedCategory === 'All Posts' || 
        post.category.toLowerCase() === selectedCategory.toLowerCase();
      
      const matchesSearch = 
        searchQuery === '' ||
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesSearch;
    });

    if (sortBy === 'oldest') {
      result = [...result].reverse();
    }

    return result;
  }, [posts, selectedCategory, searchQuery, sortBy]);

  // Pagination calculation
  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / postsPerPage));
  const currentGridPosts = useMemo(() => {
    const start = (currentPage - 1) * postsPerPage;
    return filteredPosts.slice(start, start + postsPerPage);
  }, [filteredPosts, currentPage, postsPerPage]);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setNewsletterSubscribed(true);
      setNewsletterEmail('');
      setTimeout(() => setNewsletterSubscribed(false), 5000);
    }
  };

  const getCategoryColorClass = (category: string) => {
    const cat = category.toLowerCase();
    if (cat.includes('seo')) return styles.tagSeo;
    if (cat.includes('marketing')) return styles.tagMarketing;
    if (cat.includes('ai') || cat.includes('automation')) return styles.tagAi;
    if (cat.includes('web')) return styles.tagWeb;
    if (cat.includes('hotel') || cat.includes('industry')) return styles.tagIndustry;
    return styles.tagGrowth;
  };

  return (
    <div className={styles.wrapper}>
      {/* Ambient background glows */}
      <div className={styles.ambientGlowTop} />
      <div className={styles.ambientGlowRight} />

      {/* 🌟 HERO SECTION */}
      <section className={styles.heroSection}>
        <div className={styles.heroContent}>
          <motion.h1
            className={styles.eyebrowBadge}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Sparkles size={14} className={styles.eyebrowIcon} />
            <span>Digital Marketing &amp; SEO Blog</span>
          </motion.h1>

          <motion.div
            className={styles.heroTitle}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Ideas, Strategies & <span className={styles.gradientText}>Growth</span> for Modern Businesses
          </motion.div>

          <motion.p 
            className={styles.heroSubtitle}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Actionable insights on digital marketing, web development, SEO, AI automation, and business growth.
          </motion.p>
        </div>

        {/* 🎨 3D FLOATING DECORATIVE BADGES */}
        <div className={styles.floatingBadgesContainer}>
          <motion.div 
            className={`${styles.floatingCard} ${styles.floatLaptop}`}
            animate={{ y: [0, -12, 0], rotate: [0, 1.5, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
          >
            <div className={styles.miniLaptopScreen}>
              <Laptop size={36} className={styles.laptopIcon} />
              <div className={styles.screenWave} />
            </div>
          </motion.div>

          <motion.div 
            className={`${styles.floatingCard} ${styles.floatChart}`}
            animate={{ y: [0, -10, 0], rotate: [0, -2, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut', delay: 0.8 }}
          >
            <TrendingUp size={24} className={styles.badgeChartIcon} />
            <div className={styles.chartBars}>
              <span style={{ height: '40%' }} />
              <span style={{ height: '70%' }} />
              <span style={{ height: '100%' }} />
            </div>
          </motion.div>

          <motion.div 
            className={`${styles.floatingCard} ${styles.floatBulb}`}
            animate={{ y: [0, -14, 0], rotate: [0, 2, 0] }}
            transition={{ repeat: Infinity, duration: 5.5, ease: 'easeInOut', delay: 1.4 }}
          >
            <Lightbulb size={24} className={styles.badgeBulbIcon} />
          </motion.div>
        </div>
      </section>

      {/* 🚀 FEATURED POST CARD */}
      {featuredPost && (
        <section className={styles.featuredSection}>
          <motion.div 
            className={styles.featuredCard}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <Link href={`/blog/${featuredPost.slug}`} className={styles.featuredImageLink}>
              <div className={styles.featuredImageContainer}>
                <Image
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 850px"
                  quality={95}
                  unoptimized={Boolean(featuredPost.image?.includes('supabase.co') || featuredPost.image?.startsWith('http'))}
                  className={styles.featuredImg}
                  priority
                />
                <div className={styles.featuredBadgeOverlay}>
                  <span>Featured</span>
                </div>
              </div>
            </Link>

            <div className={styles.featuredDetails}>
              <div className={styles.featuredTopRow}>
                <span className={styles.featuredPill}>Featured</span>
                <span className={`${styles.categoryPill} ${getCategoryColorClass(featuredPost.category)}`}>
                  {featuredPost.category}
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

              <div className={styles.featuredMetaRow}>
                <div className={styles.authorGroup}>
                  <div className={styles.authorAvatarWrap}>
                    <Image
                      src={featuredPost.authorAvatar || '/assets/images/zaviroq-founder.png'}
                      alt={featuredPost.author}
                      width={38}
                      height={38}
                      className={styles.authorAvatar}
                    />
                  </div>
                  <div className={styles.authorText}>
                    <span className={styles.authorName}>{featuredPost.author}</span>
                    <span className={styles.postMeta}>
                      {featuredPost.date} · {featuredPost.readTime}
                    </span>
                  </div>
                </div>

                <Link href={`/blog/${featuredPost.slug}`} className={styles.readArticleBtn}>
                  <span>Read Article</span>
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </div>
          </motion.div>
        </section>
      )}

      {/* 🏷️ TOPIC FILTER TABS */}
      <section className={styles.controlsSection}>
        <div className={styles.topicHeader}>
          <span className={styles.browseLabel}>Browse by Topic</span>
          <div className={styles.topicPills}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`${styles.topicButton} ${selectedCategory === cat ? styles.activeTopicButton : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 🔍 SEARCH AND SORT BAR */}
        <div className={styles.searchSortBar}>
          <div className={styles.searchBox}>
            <Search size={18} className={styles.searchIcon} />
            <input
              type="text"
              placeholder="Search articles, topics, or insights..."
              value={searchQuery}
              onChange={handleSearchChange}
              className={styles.searchInput}
            />
            {searchQuery && (
              <button 
                type="button" 
                onClick={() => setSearchQuery('')}
                className={styles.clearSearchBtn}
              >
                ×
              </button>
            )}
          </div>

          <div className={styles.sortBox}>
            <span className={styles.sortLabel}>Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'latest' | 'oldest')}
              className={styles.sortSelect}
            >
              <option value="latest">Latest</option>
              <option value="oldest">Oldest</option>
            </select>
          </div>
        </div>
      </section>

      {/* 📰 ARTICLES GRID */}
      <section className={styles.articlesGridSection}>
        {filteredPosts.length === 0 ? (
          <div className={styles.noPostsFound}>
            <Search size={40} className={styles.noPostsIcon} />
            <h3>No articles found</h3>
            <p>Try adjusting your search query or choosing another topic.</p>
            <button 
              type="button" 
              onClick={() => { setSelectedCategory('All Posts'); setSearchQuery(''); }}
              className={styles.resetFiltersBtn}
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <motion.div 
            layout
            className={styles.gridContainer}
          >
            <AnimatePresence mode="popLayout">
              {currentGridPosts.map((post, index) => (
                <motion.article
                  key={post.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className={styles.articleCard}
                >
                  <Link href={`/blog/${post.slug}`} className={styles.cardImageLink}>
                    <div className={styles.cardImageContainer}>
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                        quality={95}
                        unoptimized={Boolean(post.image?.includes('supabase.co') || post.image?.startsWith('http'))}
                        className={styles.cardImg}
                      />
                    </div>
                  </Link>

                  <div className={styles.cardBody}>
                    <div className={styles.cardCategoryRow}>
                      <span className={`${styles.categoryPill} ${getCategoryColorClass(post.category)}`}>
                        {post.category}
                      </span>
                    </div>

                    <h3 className={styles.cardTitle}>
                      <Link href={`/blog/${post.slug}`}>
                        {post.title}
                      </Link>
                    </h3>

                    <p className={styles.cardExcerpt}>
                      {post.excerpt}
                    </p>

                    <div className={styles.cardFooter}>
                      <div className={styles.cardMeta}>
                        <Calendar size={13} className={styles.metaIcon} />
                        <span>{post.date}</span>
                        <span className={styles.metaDivider}>·</span>
                        <Clock size={13} className={styles.metaIcon} />
                        <span>{post.readTime}</span>
                      </div>

                      <Link href={`/blog/${post.slug}`} className={styles.cardArrowBtn} aria-label={`Read ${post.title}`}>
                        <ArrowUpRight size={16} />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* 🔢 PAGINATION */}
        {totalPages > 1 && (
          <div className={styles.paginationRow}>
            <button
              type="button"
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className={styles.pageArrowBtn}
              aria-label="Previous Page"
            >
              <ChevronLeft size={18} />
            </button>

            {Array.from({ length: totalPages }).map((_, idx) => {
              const pageNum = idx + 1;
              return (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => setCurrentPage(pageNum)}
                  className={`${styles.pageNumberBtn} ${currentPage === pageNum ? styles.activePageNumber : ''}`}
                >
                  {pageNum}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className={styles.pageArrowBtn}
              aria-label="Next Page"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </section>

      {/* 📬 NEWSLETTER BANNER */}
      <section className={styles.newsletterSection}>
        <motion.div 
          className={styles.newsletterCard}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className={styles.newsletterLeft}>
            <div className={styles.mailIconBox}>
              <Mail size={24} className={styles.mailIcon} />
            </div>
            <div className={styles.newsletterText}>
              <h3 className={styles.newsletterTitle}>
                Get the Latest Insights from <span className={styles.gradientText}>Zaviroq</span>
              </h3>
              <p className={styles.newsletterDesc}>
                Subscribe to our blog and receive practical tips, industry updates, and growth strategies straight to your inbox.
              </p>
            </div>
          </div>

          <form onSubmit={handleNewsletterSubmit} className={styles.newsletterForm}>
            <div className={styles.emailInputWrapper}>
              <Mail size={16} className={styles.inputMailIcon} />
              <input
                type="email"
                required
                placeholder="Enter your email address"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className={styles.emailInput}
              />
            </div>
            <button type="submit" className={styles.subscribeBtn}>
              <span>{newsletterSubscribed ? 'Subscribed!' : 'Subscribe'}</span>
              <ArrowUpRight size={16} />
            </button>
          </form>
        </motion.div>
      </section>
    </div>
  );
}
