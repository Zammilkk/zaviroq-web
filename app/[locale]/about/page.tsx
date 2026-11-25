import styles from './page.module.css';
import RevealOnScroll from '../RevealOnScroll';
import { ArrowRight, Layers } from 'lucide-react';
import { Link } from '@/i18n/routing';
import ThinkingSection from '../../components/ThinkingSection';
import PremiumAbout from '../../components/PremiumAbout';
import AboutStory from './AboutStory';
import { getLivePageData } from '@/lib/pagesData';
import type { Metadata } from 'next';

export const revalidate = 300; // cached; refreshed every 5 min and on admin save

export async function generateMetadata(): Promise<Metadata> {
  const aboutData = await getLivePageData<any>('about', {});
  const seo = aboutData?.seo || {};
  const title = seo.title || 'About Zaviroq | Digital Marketing & Web Agency';
  const description = seo.description || 'Learn about Zaviroq, our mission, and our team of digital marketing, SEO, and web development specialists scaling brands across Mangalore, India, and the GCC.';
  const ogImage = seo.ogImage || '/og-image.png';

  return {
    title,
    description,
    alternates: {
      canonical: 'https://www.zaviroq.com/about',
    },
    openGraph: {
      title,
      description,
      url: 'https://www.zaviroq.com/about',
      siteName: 'Zaviroq',
      locale: 'en_IN',
      type: 'website',
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: 'About Zaviroq',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function AboutPage({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params;
  const aboutData = await getLivePageData<any>('about', {});
  const hero = aboutData?.hero || {};
  const stats = (aboutData?.stats && Array.isArray(aboutData.stats) && aboutData.stats.length > 0) ? aboutData.stats : [];

  return (
    <div className={styles.container}>
      {/* 🚀 PREMIUM HERO */}
      <div className={styles.premiumHero}>
        <div className={styles.heroBgLayer}></div>

        <div className={styles.heroLeft}>
          <RevealOnScroll align="flex-start">
            {/* 🧭 BREADCRUMB NAVIGATION - PROPERLY INSIDE HERO COLUMN */}
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
              <Link href="/">Home</Link>
              <span className={styles.breadcrumbSep}>/</span>
              <span className={styles.breadcrumbCurrent}>About Us</span>
            </nav>

            <h1 className={styles.heroEyebrow}>
              <span className={styles.eyebrowLine}></span> About Zaviroq, a Digital Marketing Agency in Mangalore
            </h1>
            <div className={styles.heroTitle}>
              {hero.title || 'People. Strategy.'} <span className={styles.heroGradient}>{hero.accentTitle || 'Real Growth.'}</span>
            </div>
            <p className={styles.heroSubtitle}>
              {hero.description || 'We design, develop and market digital experiences that help businesses grow — in the UAE, Saudi Arabia and India.'}
            </p>
            
            <div className={styles.heroCtas}>
              <Link href="/contact" className={styles.btnWork}>
                {hero.ctaPrimaryText || 'Work With Us'} <ArrowRight size={18} />
              </Link>
              <Link href="/services" className={styles.btnServicesUnique}>
                <div className={styles.servicesIconWrapper}>
                  <Layers size={18} />
                </div>
                <span>{hero.ctaSecondaryText || 'Explore Services'}</span>
              </Link>
            </div>

            {stats.length > 0 && (
              <div className={styles.heroStats}>
                {stats.map((st: any, idx: number) => (
                  <div key={idx} className={styles.statBox}>
                    <div className={styles.statNum}>{st.value}</div>
                    <div className={styles.statLabel}>{st.label}</div>
                  </div>
                ))}
              </div>
            )}
          </RevealOnScroll>
        </div>
        
        <div className={styles.heroRight}>
          <RevealOnScroll delay={150}>
          <div className={styles.heroVisualGlow}></div>
          
          <img 
            src={hero.founderImage || '/assets/images/why-img.avif'} 
            alt="Digital Growth Partner" 
            className={styles.founderImg} 
          />

          <div className={styles.floatingWidget}>
            <div className={styles.widgetIcon}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 20V10M12 20V4M6 20v-4"/></svg>
            </div>
            <div className={styles.widgetText}>
              Scaling<br />Brands<br />Digitally
            </div>
            <div className={styles.widgetArrow}>
              <ArrowRight size={12} />
            </div>
          </div>
          </RevealOnScroll>
        </div>
      </div>
      
      {/* 📖 STORY, FOUNDER, HOW WE WORK, FAQs (shown only when filled in) */}
      <AboutStory story={aboutData?.story} />

      {/* 🌟 THE THINKING BEHIND ZAVIROQ SECTION */}
      <ThinkingSection content={aboutData?.thinking} />

      {/* 🌟 PREMIUM ABOUT SECTIONS */}
      <PremiumAbout values={aboutData?.values} approach={aboutData?.approach} />

    </div>
  );
}