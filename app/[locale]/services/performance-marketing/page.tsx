import styles from './page.module.css';
import type { Metadata } from 'next';
import { getLivePageData } from '@/lib/pagesData';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'Performance Marketing & Paid Ads Agency | Zaviroq',
  description: 'High-ROI Google Ads, Meta Ads, LinkedIn Ads, and PPC campaign management across Mangalore, India, the UAE, and Saudi Arabia.',
  alternates: {
    canonical: 'https://www.zaviroq.com/services/performance-marketing',
  },
  openGraph: {
    title: 'Performance Marketing & Paid Ads Agency | Zaviroq',
    description: 'High-ROI Google Ads, Meta Ads, LinkedIn Ads, and PPC campaign management across Mangalore, India, the UAE, and Saudi Arabia.',
    url: 'https://www.zaviroq.com/services/performance-marketing',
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

export default async function ServicesCategoryPage({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params;
  const pageData = (await getLivePageData('performance_marketing').catch(() => null)) as any;
  const hero = pageData?.hero || {};

  return (
    <div className={styles.pageWrapper}>
      <section className={styles.heroTop}>
        <div className={styles.heroTopBgLayer}></div>
        <div className={styles.watermarkBg}>MARKETING</div>
        
        <div className={styles.heroTopContainer}>
          <div className={styles.heroTopLeft}>
            <div className={styles.heroEyebrow}>
              <span className={styles.eyebrowLine}></span> {hero.badge || 'AGGRESSIVE GROWTH'}
            </div>
            
            <h1 className={styles.heroTopTitle}>
              {hero.title || 'Performance'}<br />
              <span className={styles.heroHighlight}>{hero.accentTitle || 'Marketing.'}</span>
            </h1>
            
            <p className={styles.heroTopSub}>
              {hero.description || 'Google, Meta, LinkedIn, TikTok & PPC'}
            </p>
          </div>
          <div className={styles.heroTopRight}>
            <div className={styles.heroTopImageWrapper}>
              <img 
                src={hero.image || '/assets/images/services-hero-bg.png'} 
                alt="MARKETING" 
                className={styles.heroTopImage} 
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}