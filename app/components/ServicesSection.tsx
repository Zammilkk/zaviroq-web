"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styles from './ServicesSection.module.css';
import { 
  Monitor, Search, Megaphone, Users, Code, ShoppingBag, 
  PenTool, Bot, LayoutDashboard, ChevronLeft, ChevronRight, ArrowRight 
} from 'lucide-react';
import { ServicesContent, defaultHomepageData } from '@/lib/homepageDefaults';

const defaultServiceIcons = [
  Monitor,          // Website Design
  Search,           // SEO Optimization
  Megaphone,        // Paid Advertising
  Users,            // Social Media Marketing
  Code,             // Website Development
  ShoppingBag,      // E-Commerce Solutions
  PenTool,          // Branding & Identity
  Bot,              // AI & Automation
  LayoutDashboard   // Business Software
];

export function getServiceLink(svc: { title?: string; link?: string }): string {
  if (svc.link && svc.link.trim()) return svc.link;
  const title = (svc.title || '').toLowerCase();
  if (title.includes('design') && (title.includes('web') || title.includes('site') || title.includes('ui'))) {
    return '/services/website-design';
  }
  if (title.includes('seo') || title.includes('search')) {
    return '/services/seo';
  }
  if (title.includes('advertising') || title.includes('ad') || title.includes('ppc')) {
    return '/services/paid-advertising';
  }
  if (title.includes('social') || title.includes('media') || title.includes('reels')) {
    return '/services/social-media-marketing';
  }
  if (title.includes('development') || title.includes('dev') || title.includes('next') || title.includes('react')) {
    return '/services/website-development';
  }
  if (title.includes('ecommerce') || title.includes('commerce') || title.includes('store') || title.includes('shopify')) {
    return '/services/ecommerce-development';
  }
  if (title.includes('brand') || title.includes('graphic') || title.includes('logo')) {
    return '/services/branding';
  }
  if (title.includes('ai') || title.includes('automation') || title.includes('bot')) {
    return '/services/ai-automation';
  }
  if (title.includes('software') || title.includes('erp') || title.includes('dashboard')) {
    return '/services/business-software';
  }
  if (title.includes('consultation')) {
    return '/contact';
  }
  return '/services';
}

export default function ServicesSection({ content }: { content?: ServicesContent }) {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(2);

  const data = content || defaultHomepageData.services_section;
  const items = data.items && data.items.length > 0 ? data.items : defaultHomepageData.services_section.items;

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const getCardStyle = (index: number) => {
    let offset = index - activeIndex;
    
    if (offset > Math.floor(items.length / 2)) {
      offset -= items.length;
    } else if (offset < -Math.floor(items.length / 2)) {
      offset += items.length;
    }

    const absOffset = Math.abs(offset);
    const translateX = offset * 220;
    const scale = 1 - absOffset * 0.15;
    const rotateY = offset === 0 ? 0 : offset < 0 ? 35 : -35;
    const zIndex = 10 - absOffset;
    const opacity = absOffset > 2 ? 0 : 1 - absOffset * 0.15;

    return {
      transform: `translateX(calc(-50% + ${translateX}px)) scale(${scale}) perspective(1000px) rotateY(${rotateY}deg)`,
      zIndex,
      opacity,
      visibility: absOffset > 3 ? 'hidden' : 'visible'
    } as React.CSSProperties;
  };

  const handleCardClick = (index: number, linkHref: string) => {
    if (typeof window !== 'undefined' && window.innerWidth <= 768) {
      router.push(linkHref);
      return;
    }
    if (index === activeIndex) {
      router.push(linkHref);
    } else {
      setActiveIndex(index);
    }
  };

  return (
    <section className={styles.servicesSection}>
      <div className={styles.header}>
        <div className={styles.titleArea}>
          <div className={styles.eyebrowWrap}>
            <div className={styles.eyebrowLine}></div>
            <span className={styles.eyebrow}>{data.eyebrow}</span>
            <div className={styles.eyebrowLine}></div>
          </div>
          <h2 className={styles.headline}>
            {data.headline}
          </h2>
          <p className={styles.subtext}>
            {data.description}
          </p>
        </div>
      </div>

      <div className={styles.carouselContainer}>
        <button className={styles.navBtn} onClick={prevSlide} aria-label="Previous service">
          <ChevronLeft size={24} />
        </button>
        
        <div className={styles.cardsWrapper}>
          {items.map((svc, index) => {
            const Icon = defaultServiceIcons[index % defaultServiceIcons.length];
            const isActive = index === activeIndex;
            const linkHref = getServiceLink(svc);
            
            return (
              <div 
                key={svc.id || index}
                className={`${styles.card} ${isActive ? styles.activeCard : ''}`}
                style={getCardStyle(index)}
                onClick={() => handleCardClick(index, linkHref)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleCardClick(index, linkHref);
                  }
                }}
                aria-label={`Service: ${svc.title}`}
              >
                <div className={styles.cardInner}>
                  <div className={styles.iconBox}>
                    <Icon size={32} strokeWidth={1.5} />
                  </div>

                  <Link 
                    href={linkHref}
                    className={styles.cardTitleLink}
                    onClick={(e) => {
                      if (typeof window !== 'undefined' && window.innerWidth <= 768) {
                        return; // Direct navigation on mobile
                      }
                      if (!isActive) {
                        e.preventDefault();
                        setActiveIndex(index);
                      }
                    }}
                  >
                    <h3>{svc.title}</h3>
                  </Link>

                  <p>{svc.desc}</p>
                  
                  <div className={styles.cardFooter}>
                    <Link 
                      href={linkHref} 
                      className={styles.exploreLink}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span>View Details</span>
                      <ArrowRight size={14} />
                    </Link>

                    <Link 
                      href={linkHref} 
                      className={styles.cardBtn} 
                      aria-label={`Explore ${svc.title} detail page`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <ArrowRight size={18} />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <button className={styles.navBtn} onClick={nextSlide} aria-label="Next service">
          <ChevronRight size={24} />
        </button>
      </div>
    </section>
  );
}
