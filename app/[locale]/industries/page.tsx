import React from 'react';
import styles from './page.module.css';
import Link from 'next/link';
import type { Metadata } from 'next';
import { 
  Sparkles, 
  ArrowRight, 
  Play, 
  Target, 
  Layers, 
  BarChart3, 
  ShieldCheck, 
  ArrowUpRight 
} from 'lucide-react';
import RevealOnScroll from '../RevealOnScroll';
import { 
  HeroFloatingCollage, 
  IndustryGridAndSpotlight 
} from './IndustriesInteractive';
import { getLivePageData } from '@/lib/pagesData';
import IndustriesDetails from './IndustriesDetails';

export const revalidate = 300; // cached; refreshed every 5 min and on admin save

export const metadata: Metadata = {
  title: 'Digital Marketing by Industry in Mangalore | Zaviroq',
  description: 'Digital marketing, SEO, websites and ads for real estate, healthcare, hotels, e-commerce, education and B2B businesses in Mangalore and beyond.',
  alternates: {
    canonical: 'https://www.zaviroq.com/industries',
  },
  openGraph: {
    title: 'Digital Marketing by Industry in Mangalore | Zaviroq',
    description: 'Industry-focused digital marketing, SEO, and web development strategies tailored for real business growth.',
    url: 'https://www.zaviroq.com/industries',
    siteName: 'Zaviroq',
    locale: 'en_IN',
    type: 'website',
    images: [{ url: 'https://www.zaviroq.com/og-image.png', width: 1200, height: 630, alt: 'Zaviroq Industry Solutions' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Digital Marketing by Industry in Mangalore | Zaviroq',
    description: 'Industry-focused digital marketing, SEO, and web development strategies tailored for real business growth.',
    images: ['https://www.zaviroq.com/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function IndustriesPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const pageData = await getLivePageData('industries') || {};
  const hero = pageData.hero || {};
  const heroFloatingCards = pageData.heroFloatingCards;
  const sectionHeader = pageData.sectionHeader || {};
  const cards = pageData.cards;
  const values = pageData.values && pageData.values.length > 0 ? pageData.values : [
    { title: "Industry Expertise", description: "Deep understanding of your market and customer behavior." },
    { title: "Tailored Strategies", description: "Custom plans for your industry, not a one-size-fits-all approach." },
    { title: "Measurable Results", description: "Performance-driven campaigns with clear business impact." },
    { title: "Long-Term Growth", description: "Build a strong, sustainable digital presence." }
  ];
  const banner = pageData.banner || {};

  // Schema.org Injections
  const jsonLdWebPage = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Industry Digital Growth Solutions',
    url: 'https://www.zaviroq.com/industries',
    description: 'Industry-focused digital marketing, web, and technology solutions designed for real business outcomes.',
    publisher: {
      '@type': 'Organization',
      name: 'Zaviroq',
      url: 'https://www.zaviroq.com',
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
        name: 'Industries',
        item: 'https://www.zaviroq.com/industries',
      },
    ],
  };

  return (
    <div className={styles.pageWrapper}>
      {/* Schema.org Injections */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebPage) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />

      {/* Atmospheric Ambient Glows & Grid */}
      <div className={styles.bgGlow1} />
      <div className={styles.bgGlow2} />
      <div className={styles.gridPattern} />

      {/* ── 1. HERO SECTION (2-Column Architecture Matching Mockup) ── */}
      <RevealOnScroll delay={50} yOffset={25}>
        <section className={styles.heroSection}>
          {/* Left Column Content */}
          <div className={styles.heroContentLeft}>
            {/* Breadcrumb Navigation - Properly Inside Hero Column */}
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span className={styles.breadcrumbSep}>›</span>
              <span className={styles.breadcrumbCurrent}>Industries</span>
            </nav>

            <div className={styles.heroEyebrowPill}>
              <Layers size={14} />
              <span>{hero.badge || "Industries We Serve"}</span>
            </div>

            <h1 className={styles.heroTitle}>
              {hero.title || "Digital Growth Solutions"}<br />
              for <span className={styles.heroHighlight}>{hero.accentTitle || "Diverse Industries"}</span>
            </h1>

            <p className={styles.heroSub}>
              {hero.description || "Industry-focused digital marketing, web, and technology solutions designed for real business outcomes."}
            </p>

            <div className={styles.heroBtnRow}>
              <Link href={hero.primaryCtaLink || "/contact"} className={styles.btnPrimary}>
                <span>{hero.primaryCtaText || "Discuss Your Industry Needs"}</span>
                <ArrowRight size={17} />
              </Link>

              <Link href={hero.secondaryCtaLink || "/portfolio"} className={styles.btnSecondary}>
                <Play size={13} fill="currentColor" />
                <span>{hero.secondaryCtaText || "See Our Work"}</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Single 3D Hero Graphic */}
          <HeroFloatingCollage image={hero.heroImage} />
        </section>
      </RevealOnScroll>

      {/* ── 2. "INDUSTRIES WE POWER" & SPOTLIGHT SECTION ── */}
      <RevealOnScroll delay={80} yOffset={30}>
        <section className={styles.sectionContainer}>
          {/* Centered Section Header */}
          <div className={styles.sectionHeaderCenter}>
            <span className={styles.sectionEyebrowBadge}>
              {sectionHeader.badge || "OUR EXPERTISE"}
            </span>
            <h2 className={styles.sectionMainTitle}>
              {sectionHeader.title || "Industries"} <span className={styles.heroHighlight}>{sectionHeader.accentTitle || "We Power"}</span>
            </h2>
            <p className={styles.sectionSubText}>
              {sectionHeader.description || "From real estate to healthcare, we help businesses across sectors build a stronger digital presence, generate qualified leads, and scale revenue."}
            </p>
          </div>

          {/* 8-Card Grid + Interactive Spotlight */}
          <IndustryGridAndSpotlight items={cards} spotlightBadge={pageData.spotlight?.badge} />

          {/* ── 4. 4 KEY VALUE PROPOSITIONS ROW ── */}
          <div className={styles.differentiatorsGrid}>
            {values.map((v: any, idx: number) => {
              const Icon = idx === 0 ? Target : idx === 1 ? Layers : idx === 2 ? BarChart3 : ShieldCheck;
              return (
                <div key={idx} className={styles.differentiatorItem}>
                  <div className={styles.diffIconCircle}>
                    <Icon size={22} />
                  </div>
                  <h3 className={styles.diffTitle}>{v.title}</h3>
                  <p className={styles.diffDesc}>
                    {v.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </RevealOnScroll>

      {/* What we do for each industry + FAQs (server-rendered) */}
      <IndustriesDetails />

      {/* ── 5. BOTTOM CTA BANNER (Luminous Purple Stage with 3D Growth Card) ── */}
      <RevealOnScroll delay={100} yOffset={30}>
        <div className={styles.bottomCtaWrapper}>
          <div className={styles.bottomCtaCard}>
            <div className={styles.ctaGlowSphere} />

            {/* Left Content */}
            <div className={styles.ctaLeftCol}>
              <div className={styles.ctaPillBadge}>
                <Sparkles size={13} />
                <span>{banner.badge || "Let's Grow Your Industry Presence"}</span>
              </div>

              <h2 className={styles.ctaHeadline}>
                {banner.title || "Ready to Grow Your Business in Your Industry?"}
              </h2>

              <p className={styles.ctaSubtitle}>
                {banner.description || "Get a customized digital strategy tailored to your industry, goals, and market."}
              </p>

              <div className={styles.ctaBtnRow}>
                <Link href={banner.primaryCtaLink || "/contact"} className={styles.ctaBtnWhite}>
                  <span>{banner.primaryCtaText || "Talk to Our Experts"}</span>
                  <ArrowRight size={17} />
                </Link>

                <Link href={banner.secondaryCtaLink || "/portfolio"} className={styles.ctaBtnGhost}>
                  <Play size={13} fill="currentColor" />
                  <span>{banner.secondaryCtaText || "View Our Portfolio"}</span>
                </Link>
              </div>
            </div>

            {/* Right 3D Glass Growth Card */}
            <div className={styles.ctaRightCol}>
              <div className={styles.growthGlassCard}>
                <div className={styles.growthCardHeader}>
                  <div className={styles.growthBrandEmblem}>Z</div>
                  <ArrowUpRight size={24} className={styles.growthArrowIcon} />
                </div>

                <div className={styles.growthBarsContainer}>
                  <div className={`${styles.barCol} ${styles.bar1}`} />
                  <div className={`${styles.barCol} ${styles.bar2}`} />
                  <div className={`${styles.barCol} ${styles.bar3}`} />
                  <div className={`${styles.barCol} ${styles.bar4}`} />
                  <div className={`${styles.barCol} ${styles.bar5}`} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </div>
  );
}
