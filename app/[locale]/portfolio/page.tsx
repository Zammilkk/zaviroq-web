import styles from './page.module.css';
import RevealOnScroll from '../RevealOnScroll';
import PortfolioGrid from './PortfolioGrid';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Layers, ArrowRight, Play, Users, BarChart3, 
  Trophy, Sparkles, CheckCircle2, ArrowUpRight,
  ShieldCheck, Gem
} from 'lucide-react';
import { getLivePageData } from '@/lib/pagesData';

export const revalidate = 300; // cached; refreshed every 5 min and on admin save

export const metadata: Metadata = {
  title: 'Digital Portfolio & Client Case Studies | Zaviroq',
  description: 'Explore our portfolio of modern websites, UI/UX designs, and digital solutions built to help businesses grow and stand out across India and the GCC.',
  alternates: {
    canonical: 'https://www.zaviroq.com/portfolio',
  },
  openGraph: {
    title: 'Digital Portfolio & Client Case Studies | Zaviroq',
    description: 'Explore our portfolio of modern websites, UI/UX designs, and digital solutions built to help businesses grow and stand out across India and the GCC.',
    url: 'https://www.zaviroq.com/portfolio',
    siteName: 'Zaviroq',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: 'https://www.zaviroq.com/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Zaviroq Portfolio & Case Studies',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Digital Portfolio & Client Case Studies | Zaviroq',
    description: 'Explore our portfolio of modern websites, creative designs, and digital solutions built to help businesses grow, engage, and stand out.',
    images: ['https://www.zaviroq.com/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function PortfolioPage({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params;
  const portfolioData = await getLivePageData<any>('portfolio', {});
  const hero = portfolioData?.hero || {};
  const stats = portfolioData?.stats || [];
  const cta = portfolioData?.cta || {};
  const projects = portfolioData?.projects;

  return (
    <div className={styles.pageContainer}>
      
      {/* 🚀 EXACT HERO SECTION */}
      <section className={styles.heroSection}>
        <div className={styles.heroWrapper}>
          
          {/* Left Hero Column */}
          <div className={styles.heroLeftCol}>
            <RevealOnScroll align="flex-start">
              {/* 🧭 PROPER ALIGNED BREADCRUMB NAVIGATION */}
              <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <Link href="/">Home</Link>
                <span className={styles.breadcrumbSep}>/</span>
                <span className={styles.breadcrumbCurrent}>Portfolio</span>
              </nav>
              
              {/* Badge: Our Portfolio */}
              <h1 className={styles.portfolioBadge}>
                <Layers size={14} className={styles.badgeIcon} />
                <span>Our Work: Website, Branding &amp; Marketing Projects</span>
              </h1>

              {/* Main Headline */}
              <div className={styles.heroTitle}>
                {hero.title ? (
                  <>
                    {hero.title}<br />
                    <span className={styles.highlightText}>{hero.accentTitle || 'Drive Real Results'}</span>
                  </>
                ) : (
                  <>
                    Crafting Digital<br />
                    Experiences That<br />
                    <span className={styles.highlightText}>Drive Real Results</span>
                  </>
                )}
              </div>

              {/* Subtitle */}
              <p className={styles.heroSubtitle}>
                {hero.subtitle || 'Explore our portfolio of modern websites, creative designs, and digital solutions built to help businesses grow, engage, and stand out.'}
              </p>

              {/* Action Buttons */}
              <div className={styles.heroButtonRow}>
                <a href="#projects-grid" className={styles.btnPrimaryView}>
                  <span>View Our Projects</span>
                  <ArrowRight size={17} />
                </a>

                <Link href="/services" className={styles.btnSecondaryProcess}>
                  <div className={styles.playIconCircle}>
                    <Play size={12} fill="currentColor" />
                  </div>
                  <span>Watch Our Process</span>
                </Link>
              </div>

            </RevealOnScroll>
          </div>

          {/* Right Hero Column: 3D Multi-Device Showcase Stage */}
          <div className={styles.heroRightCol}>
            <RevealOnScroll delay={100} align="stretch">
              <div className={styles.heroMockupStage}>
                
                {/* 3D Devices Image */}
                <div className={styles.deviceImageContainer}>
                  <Image 
                    src={hero.heroDevicesImg || '/assets/portfolio-exact/hero-devices-hd.png'}
                    alt="Zaviroq Portfolio Multi-Device Showcase"
                    width={850}
                    height={480}
                    priority
                    className={styles.devicesImage}
                    unoptimized={Boolean(hero.heroDevicesImg?.startsWith('http') || hero.heroDevicesImg?.startsWith('data:'))}
                  />
                </div>

                {/* Floating Glass Feature Badge */}
                <div className={styles.floatingFeatureCard}>
                  <div className={styles.floatingCardIcon}>
                    <Gem size={18} />
                  </div>
                  <div className={styles.floatingCardText}>
                    <strong>Modern Design</strong>
                    <span>Fast Performance</span>
                    <span>Real Business Impact</span>
                  </div>
                </div>

              </div>
            </RevealOnScroll>
          </div>

        </div>
      </section>

      {/* 🧊 3x3 PORTFOLIO WORK GRID & FILTER TABS */}
      <section id="projects-grid" className={styles.gridSection}>
        <div className={styles.gridContainer}>
          <PortfolioGrid locale={locale} initialProjects={projects} />
        </div>
      </section>

      {/* 📊 EXACT 4-COLUMN STATS / IMPACT BAR */}
      {stats && stats.length > 0 && (
        <section className={styles.statsSection}>
          <div className={styles.statsContainer}>
            <RevealOnScroll align="stretch">
              <div className={styles.statsCardGrid}>
                
                {/* Stat 1 */}
                <div className={styles.statColumn}>
                  <div className={styles.statIconBox}>
                    <Layers size={22} />
                  </div>
                  <div className={styles.statValue}>{stats[0]?.value}</div>
                  <div className={styles.statTitle}>{stats[0]?.label}</div>
                  <div className={styles.statSub}>
                    {stats[0]?.sub}
                  </div>
                </div>

                {/* Stat 2 */}
                <div className={styles.statColumn}>
                  <div className={styles.statIconBox}>
                    <Users size={22} />
                  </div>
                  <div className={styles.statValue}>{stats[1]?.value}</div>
                  <div className={styles.statTitle}>{stats[1]?.label}</div>
                  <div className={styles.statSub}>
                    {stats[1]?.sub}
                  </div>
                </div>

                {/* Stat 3 */}
                <div className={styles.statColumn}>
                  <div className={styles.statIconBox}>
                    <BarChart3 size={22} />
                  </div>
                  <div className={styles.statValue}>{stats[2]?.value}</div>
                  <div className={styles.statTitle}>{stats[2]?.label}</div>
                  <div className={styles.statSub}>
                    {stats[2]?.sub}
                  </div>
                </div>

                {/* Stat 4 */}
                <div className={styles.statColumn}>
                  <div className={styles.statIconBox}>
                    <Trophy size={22} />
                  </div>
                  <div className={styles.statValue}>{stats[3]?.value}</div>
                  <div className={styles.statTitle}>{stats[3]?.label}</div>
                  <div className={styles.statSub}>
                    {stats[3]?.sub}
                  </div>
                </div>

              </div>
            </RevealOnScroll>
          </div>
        </section>
      )}

      {/* 📞 EXACT BOTTOM CTA BANNER ("Ready to Start Your Next Project?") */}
      <section className={styles.ctaBannerSection}>
        <div className={styles.ctaBannerContainer}>
          <RevealOnScroll yOffset={25} align="stretch">
            <div className={styles.ctaBannerCard}>
              
              {/* Left Column: Copy & Actions */}
              <div className={styles.ctaBannerLeft}>
                
                <div className={styles.ctaPillBadge}>
                  <Sparkles size={13} className={styles.ctaSparkleIcon} />
                  <span>{cta.badge || "Let's Build Something Great"}</span>
                </div>

                <h2 className={styles.ctaMainTitle}>
                  {cta.title ? (
                    <>
                      {cta.title}<br />
                      <span className={styles.ctaTitleGradient}>{cta.accentTitle || 'Next Project?'}</span>
                    </>
                  ) : (
                    <>
                      Ready to Start Your<br />
                      <span className={styles.ctaTitleGradient}>Next Project?</span>
                    </>
                  )}
                </h2>

                <p className={styles.ctaMainSub}>
                  {cta.subtitle || "Let's turn your ideas into digital success. Get in touch and let's create something amazing together."}
                </p>

                <div className={styles.ctaBtnRow}>
                  <Link href="/contact" className={styles.ctaBtnConsult}>
                    <span>{cta.primaryCtaText || 'Get a Free Consultation'}</span>
                    <ArrowRight size={16} />
                  </Link>

                  <Link href="/services" className={styles.ctaBtnServices}>
                    <div className={styles.ctaPlayIconWrap}>
                      <Play size={11} fill="currentColor" />
                    </div>
                    <span>{cta.secondaryCtaText || 'View Our Services'}</span>
                  </Link>
                </div>

              </div>

              {/* Right Column: 3D Rising Financial Bars Visual */}
              <div className={styles.ctaBannerRight}>
                <Image 
                  src={cta.chartImg || '/assets/portfolio-exact/cta-chart-hd.png'}
                  alt="Zaviroq Financial Growth 3D Bars"
                  width={340}
                  height={190}
                  className={styles.ctaChartImg}
                  unoptimized={Boolean(cta.chartImg?.startsWith('http') || cta.chartImg?.startsWith('data:'))}
                />
              </div>

            </div>
          </RevealOnScroll>
        </div>
      </section>

    </div>
  );
}