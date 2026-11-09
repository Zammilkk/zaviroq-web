'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styles from './not-found.module.css';
import { 
  Compass, Building2, Sparkles, ArrowRight, Home, 
  Search, Terminal, ChevronRight, PhoneCall
} from 'lucide-react';

export default function NotFound() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchQuery.trim().toLowerCase();
    if (!query) return;

    if (query.includes('indus') || query.includes('real estate') || query.includes('health') || query.includes('travel')) {
      router.push('/industries');
    } else if (query.includes('serv') || query.includes('seo') || query.includes('dev') || query.includes('market')) {
      router.push('/services');
    } else if (query.includes('port') || query.includes('work') || query.includes('case')) {
      router.push('/portfolio');
    } else if (query.includes('blog') || query.includes('news') || query.includes('intel')) {
      router.push('/blog');
    } else if (query.includes('contact') || query.includes('touch') || query.includes('call') || query.includes('hire')) {
      router.push('/contact');
    } else {
      router.push('/services');
    }
  };

  const rescueCards = [
    {
      title: 'Digital Services',
      desc: 'Full-funnel organic search SEO, performance media, engineering and content systems.',
      icon: Compass,
      link: '/services'
    },
    {
      title: 'Industries We Power',
      desc: 'Tailored digital solutions for Real Estate, Healthcare, E-Commerce, and Corporate B2B.',
      icon: Building2,
      link: '/industries'
    },
    {
      title: 'Portfolio & Case Studies',
      desc: 'Inspect audited performance metrics, brand transformations, and proven client ROI.',
      icon: Sparkles,
      link: '/portfolio'
    },
    {
      title: 'Strategic Consultation',
      desc: 'Connect directly with our growth engineering teams in Dubai and Mangalore.',
      icon: PhoneCall,
      link: '/contact'
    }
  ];

  const quickChips = [
    { label: 'Technical SEO', url: '/services/seo' },
    { label: 'Performance Marketing', url: '/services/paid-advertising' },
    { label: 'Content Marketing', url: '/services/social-media-marketing' },
    { label: 'Web & App Engineering', url: '/services/website-development' },
    { label: 'Real Estate Growth', url: '/industries' },
    { label: 'Contact Architecture', url: '/contact' }
  ];

  return (
    <main className={styles.notFoundWrapper} dir="ltr">
      {/* Ambient background glows */}
      <div className={styles.ambientGlowPrimary} />
      <div className={styles.ambientGlowSecondary} />
      <div className={styles.gridPattern} />

      <div className={styles.contentContainer}>
        {/* Top telemetry status badge */}
        <div className={styles.statusBadge}>
          <span className={styles.pulseDot} />
          <span>SYSTEM EXCEPTION // ERROR 404</span>
        </div>

        {/* 404 Visual with Orbit effect */}
        <div className={styles.visualFrame}>
          <h1 className={styles.glitchCode}>404</h1>
          <div className={styles.orbitRing} />
        </div>

        {/* Title and Description */}
        <h2 className={styles.title}>
          Lost in the Digital Expanse
        </h2>

        <p className={styles.description}>
          The coordinate or page you are attempting to reach has drifted beyond our perimeter. It may have been relocated, updated, or decommissioned. Let our navigation matrix guide you back.
        </p>

        {/* Quick Search Form */}
        <div className={styles.searchBoxWrapper}>
          <form className={styles.searchBoxForm} onSubmit={handleSearch}>
            <Search size={18} className={styles.searchIcon} />
            <input 
              type="text" 
              className={styles.searchInput}
              placeholder="Search services, industries, or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className={styles.searchBtn}>
              <span>Navigate</span>
              <ArrowRight size={14} />
            </button>
          </form>
        </div>

        {/* Action Buttons */}
        <div className={styles.actionGroup}>
          <Link href="/" className={styles.btnPrimaryGlow}>
            <Home size={17} />
            <span>Return to Control Center</span>
          </Link>

          <Link href="/services" className={styles.btnSecondaryOutline}>
            <Compass size={17} />
            <span>Explore All Services</span>
          </Link>
        </div>

        {/* Popular Quick Route Chips */}
        <div className={styles.rescueHeader}>
          High Priority Routes
        </div>
        <div className={styles.chipsRow}>
          {quickChips.map((chip, idx) => (
            <Link key={idx} href={chip.url} className={styles.chipItem}>
              {chip.label}
            </Link>
          ))}
        </div>

        {/* Quick Rescue Destination Cards Grid */}
        <div className={styles.rescueGrid}>
          {rescueCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <Link key={idx} href={card.link} className={styles.rescueCard}>
                <div className={styles.rescueIconWrap}>
                  <Icon size={22} />
                </div>
                <h3 className={styles.rescueCardTitle}>
                  <span>{card.title}</span>
                  <ChevronRight size={16} className={styles.rescueCardArrow} />
                </h3>
                <p className={styles.rescueCardDesc}>{card.desc}</p>
              </Link>
            );
          })}
        </div>

        {/* Live Cyber Telemetry Strip */}
        <div className={styles.telemetryFooter}>
          <Terminal size={13} color="#818cf8" />
          <span>
            EDGE: DXB / RUH / US-EAST • PROTOCOL: TLS 1.3 • VECTOR: HTTP/3 ACTIVE
          </span>
        </div>
      </div>
    </main>
  );
}
