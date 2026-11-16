"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import styles from './ServiceVisualsRow.module.css';
import {
  WebsiteDesignVisual,
  SeoVisual,
  PaidAdsVisual,
  SocialMediaVisual,
  WebDevelopmentVisual,
  BrandingVisual,
  AiAutomationVisual,
} from './service-visuals';

interface ServiceItem {
  id: string;
  category: string;
  title: string;
  desc: string;
  link: string;
  component: React.ComponentType;
  filterGroup: 'core' | 'marketing' | 'tech';
}

const ALL_SERVICES: ServiceItem[] = [
  {
    id: 'web-design',
    category: 'Design Systems',
    title: 'Website Design',
    desc: 'Bespoke UI/UX architectures, responsive layouts, and conversion-engineered interfaces built for modern brands.',
    link: '/services/website-design',
    component: WebsiteDesignVisual,
    filterGroup: 'core',
  },
  {
    id: 'seo',
    category: 'Search Visibility',
    title: 'Search Optimization',
    desc: 'Structured crawl optimization, technical sitemaps, semantic indexing, and organic search engine growth.',
    link: '/services/seo',
    component: SeoVisual,
    filterGroup: 'marketing',
  },
  {
    id: 'paid-ads',
    category: 'Performance Marketing',
    title: 'Paid Advertising',
    desc: 'Precision audience retargeting, multi-format creative distribution, and structured conversion funnel routing.',
    link: '/services/paid-advertising',
    component: PaidAdsVisual,
    filterGroup: 'marketing',
  },
  {
    id: 'web-dev',
    category: 'Engineering',
    title: 'Web Development',
    desc: 'Full-stack Next.js and React implementations, resilient edge infrastructure, and clean source code engineering.',
    link: '/services/website-development',
    component: WebDevelopmentVisual,
    filterGroup: 'tech',
  },
  {
    id: 'social-media',
    category: 'Brand Engagement',
    title: 'Social Media',
    desc: 'Multi-platform content production, vertical reel storytelling, community activation, and organic reach expansion.',
    link: '/services/social-media-marketing',
    component: SocialMediaVisual,
    filterGroup: 'marketing',
  },
  {
    id: 'branding',
    category: 'Visual Identity',
    title: 'Branding & Design',
    desc: 'Vector typography, geometric logo marks, calibrated design systems, and cohesive brand guidelines.',
    link: '/services/branding',
    component: BrandingVisual,
    filterGroup: 'core',
  },
  {
    id: 'ai-automation',
    category: 'Intelligence',
    title: 'AI Automation',
    desc: 'Event-driven workflow triggers, automated data processing pipelines, and intelligent operational integrations.',
    link: '/services/ai-automation',
    component: AiAutomationVisual,
    filterGroup: 'tech',
  },
];

export default function ServiceVisualsRow() {
  const [activeFilter, setActiveFilter] = useState<'featured' | 'tech' | 'marketing'>('featured');

  // Display 4 primary visuals on homepage (fulfilling the 3-5 requirement)
  const displayedServices = React.useMemo(() => {
    if (activeFilter === 'tech') {
      return ALL_SERVICES.filter(s => s.filterGroup === 'tech' || s.id === 'web-design');
    }
    if (activeFilter === 'marketing') {
      return ALL_SERVICES.filter(s => s.filterGroup === 'marketing' || s.id === 'branding');
    }
    // Default featured: exactly 4 balanced disciplines
    return [
      ALL_SERVICES[0], // Website Design
      ALL_SERVICES[1], // SEO
      ALL_SERVICES[2], // Paid Ads
      ALL_SERVICES[3], // Web Development
    ];
  }, [activeFilter]);

  return (
    <section className={styles.section} aria-label="Core Service Visuals and Capabilities">
      <div className={styles.header}>
        <div className={styles.eyebrow}>
          <span className={styles.eyebrowDot}></span>
          Engineered Capabilities
        </div>
        <h2 className={styles.title}>
          Multi-Disciplinary Solutions <span className={styles.titleAccent}>Built to Scale</span>
        </h2>
        <p className={styles.description}>
          Explore our specialized digital marketing, development, and strategic disciplines engineered for sustainable growth.
        </p>
      </div>

      {/* Filter Tabs to explore 3-5 across categories */}
      <div className={styles.tabsRow} role="tablist" aria-label="Service capability filters">
        <button
          role="tab"
          aria-selected={activeFilter === 'featured'}
          className={`${styles.tabBtn} ${activeFilter === 'featured' ? styles.tabBtnActive : ''}`}
          onClick={() => setActiveFilter('featured')}
        >
          Featured Disciplines
        </button>
        <button
          role="tab"
          aria-selected={activeFilter === 'tech'}
          className={`${styles.tabBtn} ${activeFilter === 'tech' ? styles.tabBtnActive : ''}`}
          onClick={() => setActiveFilter('tech')}
        >
          Engineering & AI
        </button>
        <button
          role="tab"
          aria-selected={activeFilter === 'marketing'}
          className={`${styles.tabBtn} ${activeFilter === 'marketing' ? styles.tabBtnActive : ''}`}
          onClick={() => setActiveFilter('marketing')}
        >
          Growth & Search
        </button>
      </div>

      {/* 4 Cards Grid Row */}
      <div className={styles.grid}>
        {displayedServices.map((service) => {
          const VisualComponent = service.component;
          return (
            <Link
              key={service.id}
              href={service.link}
              className={styles.cardLink}
              title={`View ${service.title} services`}
            >
              <article className={styles.cardBody}>
                <div className={styles.visualWrapper}>
                  <VisualComponent />
                </div>
                <div className={styles.cardInfo}>
                  <span className={styles.cardCategory}>{service.category}</span>
                  <h3 className={styles.cardTitle}>
                    {service.title}
                    <span className={styles.cardArrow} aria-hidden="true">&rarr;</span>
                  </h3>
                  <p className={styles.cardDesc}>{service.desc}</p>
                  <div className={styles.cardFooter}>
                    <span>Explore Discipline</span>
                    <span aria-hidden="true">&rarr;</span>
                  </div>
                </div>
              </article>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
