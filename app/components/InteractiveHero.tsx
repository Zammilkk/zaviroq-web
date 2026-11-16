"use client";
import React, { useState, useEffect } from 'react';
import styles from './InteractiveHero.module.css';
import { ArrowRight, ArrowUpRight, Monitor, Search, PenTool, Megaphone } from 'lucide-react';
import { Link } from '@/i18n/routing';
import { HeroContent, defaultHomepageData } from '@/lib/homepageDefaults';

function AnimatedNumber({ end, suffix = "", duration = 2000 }: { end: number, suffix?: string, duration?: number }) {
  // Initialize with final value so server-rendered HTML contains the complete text
  const [count, setCount] = useState(end);

  useEffect(() => {
    let startTime: number | null = null;
    let animationFrameId: number;

    const animate = (currentTime: number) => {
      if (startTime === null) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      const easeOutExpo = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(easeOutExpo * end));

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [end, duration]);

  return <>{count}{suffix}</>;
}

export default function InteractiveHero({ content }: { content?: HeroContent }) {
  const heroData = content || defaultHomepageData.hero;
  const stats = heroData.stats || defaultHomepageData.hero.stats;

  return (
    <div className={styles.hero}>
      <div className={styles.copy}>
        <p className={styles.eyebrow}>
          <span className={styles.dot}></span> {heroData.eyebrow}
        </p>
        
        <h1 className={styles.title}>
          {heroData.title}<br />
          <span className={styles.accent}>{heroData.accentTitle}</span>
        </h1>
        
        <p className={styles.lede}>
          {heroData.description}
        </p>
        
        <div className={styles.ctas}>
          <Link href={heroData.primaryCtaLink || "/contact"} className={styles.btnPrimary} style={{textDecoration: 'none'}} title="Contact Zaviroq Digital Marketing Agency in Mangalore">
            <span>{heroData.primaryCtaText || "Start Your Project"}</span> <ArrowRight size={16} />
          </Link>
          <Link href={heroData.secondaryCtaLink || "/services"} className={styles.btnPremiumGhost} style={{textDecoration: 'none'}} title="Explore Web Design, SEO & Ads Services">
            <span>{heroData.secondaryCtaText || "Our Services"}</span> <ArrowUpRight size={15} />
          </Link>
        </div>
        
        <div className={styles.services}>
          <Link href="/services/website-design" className={styles.servicePick} title="Website Design Services">
            <Monitor size={20} className={styles.serviceIcon} />
            <span className={styles.label}>Website Design</span>
          </Link>
          <Link href="/services/seo" className={styles.servicePick} title="SEO Services">
            <Search size={20} className={styles.serviceIcon} />
            <span className={styles.label}>SEO Optimization</span>
          </Link>
          <Link href="/services/branding" className={styles.servicePick} title="Branding Services">
            <PenTool size={20} className={styles.serviceIcon} />
            <span className={styles.label}>Branding & Identity</span>
          </Link>
          <Link href="/services/paid-advertising" className={styles.servicePick} title="Paid Advertising Services">
            <Megaphone size={20} className={styles.serviceIcon} />
            <span className={styles.label}>Ads Management</span>
          </Link>
        </div>
        
        {stats && stats.length > 0 && (
          <div className={styles.statsRow}>
            {stats.map((stat, i) => (
              <React.Fragment key={i}>
                {i > 0 && <div className={styles.statDivider}></div>}
                <div className={styles.statBox}>
                  <div className={styles.statVal}><AnimatedNumber end={stat.value} suffix={stat.suffix} /></div>
                  <div className={styles.statLabel}>{stat.label}</div>
                </div>
              </React.Fragment>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
