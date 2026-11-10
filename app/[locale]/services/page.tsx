import styles from './page.module.css';
import RevealOnScroll from '../RevealOnScroll';
import { Metadata } from 'next';
import Link from 'next/link';
import ServicesGrid from '../../components/ServicesGrid';
import { servicesMasterData } from '@/data/servicesMasterData';
import { getLiveServicesCatalogAsync } from '@/lib/servicesCatalog';
import { getLivePageData } from '@/lib/pagesData';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'Digital Marketing & Web Development Services | Zaviroq',
  description: 'Comprehensive digital agency services: SEO, web development, Google Ads, performance marketing, and branding in Mangalore, India, the UAE, and Saudi Arabia.',
  alternates: {
    canonical: 'https://www.zaviroq.com/services',
  },
  openGraph: {
    title: 'Digital Marketing & Web Development Services | Zaviroq',
    description: 'Comprehensive digital agency services: SEO, web development, Google Ads, performance marketing, and branding in Mangalore, India, the UAE, and Saudi Arabia.',
    url: 'https://www.zaviroq.com/services',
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

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const servicesData = await getLivePageData<any>('services', {});
  const hero = servicesData?.hero || {};

  const liveCatalog = await getLiveServicesCatalogAsync();
  const catalogSource = liveCatalog.length > 0 ? liveCatalog : servicesMasterData;

  const categoriesMeta = catalogSource.map(cat => ({
    key: cat.slug,
    label: cat.title,
    icon: cat.iconName,
    badge: cat.eyebrow ? cat.eyebrow.split(' ')[0] : 'Premium',
    desc: cat.tagline,
    services: cat.subservices.map(sub => ({
      slug: `${cat.slug}/${sub.slug}`,
      title: sub.title
    })),
    locations: [
      { path: `/services/${cat.slug}`, title: `${cat.shortTitle} Mangalore` },
    ]
  }));

  return (
    <div className={styles.page}>
      <div className={styles.bgGlow1} />
      <div className={styles.bgGlow2} />
      <div className={styles.bgGlow3} />
      <div className={styles.gridPattern} />

      {/* Hero Watermark Background */}
      <div className={styles.watermarkBg} aria-hidden="true">
        SERVICES
      </div>

      {/* Header atmospheric glow filling behind topbar & navbar */}
      <div className={styles.heroHeaderAtmosphere} aria-hidden="true" />

      {/* Layer 1: Ambient mesh glows */}
      <div className={styles.heroAmbientGlow1} aria-hidden="true" />
      <div className={styles.heroAmbientGlow2} aria-hidden="true" />

      {/* Layer 3: Tech micro-dot precision grid */}
      <div className={styles.heroGridOverlay} aria-hidden="true" />

      <section className={styles.hero}>
        <div className={styles.heroAmbientGlow3} aria-hidden="true" />

        {/* Layer 4: Geometric perspective aura rings behind 3D artwork */}
        <div className={styles.heroAuraRings} aria-hidden="true" />

        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <span>Services</span>
        </nav>

        <div className={styles.heroContainer}>
          <div className={styles.heroLeft}>
            <RevealOnScroll align="flex-start">
              <div className={styles.heroEyebrow}>
                <span className={styles.eyebrowLine}></span> {hero.eyebrow || 'OUR SERVICES'}
              </div>
              
              <h1 className={styles.heroTitle}>
                {hero.title ? (
                  hero.title
                ) : (
                  <>
                    Digital Solutions<br />
                    That Drive <span className={styles.heroHighlight}>Real Growth.</span>
                  </>
                )}
              </h1>
              
              <p className={styles.heroSub}>
                {hero.description || 'From websites to marketing, we deliver end-to-end digital solutions to help businesses build a stronger online presence, attract the right audience, and achieve measurable growth.'}
              </p>
              
              <Link href={hero.primaryCtaLink || '/services#all'} className={styles.btnExplore}>
                {hero.primaryCtaText || 'Explore Our Services →'}
              </Link>
              
              <div className={styles.heroStatsRow}>
                <div className={styles.statItem}>
                  <div className={styles.statNum}>360+</div>
                  <div className={styles.statLabel}>Projects Delivered</div>
                </div>
                <div className={styles.statItem}>
                  <div className={styles.statNum}>50+</div>
                  <div className={styles.statLabel}>Happy Clients</div>
                </div>
                <div className={styles.statItem}>
                  <div className={styles.statNum}>3x</div>
                  <div className={styles.statLabel}>Average Growth</div>
                </div>
                <div className={styles.statItem}>
                  <div className={styles.statNum}>100%</div>
                  <div className={styles.statLabel}>Results Focused</div>
                </div>
              </div>
            </RevealOnScroll>
          </div>
          <div className={styles.heroRight}>
            <div className={styles.imageWrapper}>
              {/* Backlight halo glow specifically behind the laptop */}
              <div className={styles.laptopBackdropAura} aria-hidden="true" />
              <div className={styles.laptopRadialSpot} aria-hidden="true" />

              {/* 3D Mockup Container with smooth levitation */}
              <div className={styles.heroImageContainer}>
                <img 
                  src={hero.image || '/assets/images/services-bg.png'} 
                  alt="Zaviroq Digital Solutions & Marketing Ecosystem" 
                  className={styles.heroImage} 
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <ServicesGrid 
        categories={categoriesMeta} 
        locale={locale} 
        servicesList={servicesData?.servicesList}
        sectionHeader={servicesData?.sectionHeader}
      />
    </div>
  );
}