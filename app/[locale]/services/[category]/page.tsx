import React from 'react';
import styles from './page.module.css';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Link from 'next/link';
import { servicesMasterData, ParentCategoryItem } from '@/data/servicesMasterData';
import { getLiveServicesCatalogAsync, getLiveServicesCatalog } from '@/lib/servicesCatalog';
import { categoryEnhancedData } from '@/data/categoryEnhancedData';
import { keywordHeading, fallbackServiceTitle } from '@/lib/seoHeading';
import { BUSINESS } from '@/lib/businessInfo';
import { serviceNames, ServiceExtras as ServiceExtrasData } from '@/lib/serviceExtras';
import ServiceExtras, { SectionHeaderClasses } from '../ServiceExtras';
import { routing } from '@/i18n/routing';
import { 
  CategoryPillarsTabs, 
  CategoryModulesCarousel,
  CategoryDiagnosticMatrix, 
  CategoryAiOverviewBox, 
  CategoryFaqAccordion 
} from './CategoryInteractiveWidgets';
import RevealOnScroll from '../../RevealOnScroll';
import { 
  ArrowRight, 
  CheckCircle2, 
  Target, 
  ShieldCheck, 
  TrendingUp, 
  Sparkles, 
  Layers, 
  ChevronRight, 
  Check,
  Calendar,
  Play,
  BarChart3,
  Zap,
  Crosshair,
  Box,
  Scale,
  MessageSquare,
  Rocket,
  Crown,
  Megaphone
} from 'lucide-react';

export const revalidate = 300; // cached; refreshed every 5 min and on admin save
export const dynamicParams = true;

type Props = {
  params: Promise<{ locale: string; category: string }>;
};

function getCategoryHeadline(slug: string, tagline: string) {
  switch (slug) {
    case 'digital-marketing':
      return (
        <>
          Digital Marketing Services{' '}
          <span className={styles.heroHighlightGradient}>
            Engineered for Measurable ROI.
          </span>
        </>
      );
    case 'seo':
      return (
        <>
          SEO Services in Mangalore{' '}
          <span className={styles.heroHighlightGradient}>
            That Drive Real Business Growth.
          </span>
        </>
      );
    case 'paid-advertising':
      return (
        <>
          Stop Wasting Ad Budgets on Broad Clicks. Scale with{' '}
          <span className={styles.heroHighlightGradient}>
            High-Converting PPC.
          </span>
        </>
      );
    case 'social-media-marketing':
      return (
        <>
          Build an Unforgettable Social Presence That{' '}
          <span className={styles.heroHighlightGradient}>
            Drives Client Inquiries.
          </span>
        </>
      );
    case 'website-design':
      return (
        <>
          Modern, Conversion-First Web Design That{' '}
          <span className={styles.heroHighlightGradient}>
            Elevates Your Brand.
          </span>
        </>
      );
    case 'website-development':
      return (
        <>
          Clean Code, Sub-Second Speed, and{' '}
          <span className={styles.heroHighlightGradient}>
            Future-Proof Web Architecture.
          </span>
        </>
      );
    case 'ecommerce-development':
      return (
        <>
          High-Converting Online Stores Engineered to{' '}
          <span className={styles.heroHighlightGradient}>
            Scale Sales Velocity.
          </span>
        </>
      );
    case 'branding':
      return (
        <>
          Memorable Brand Identities That{' '}
          <span className={styles.heroHighlightGradient}>
            Command Immediate Respect.
          </span>
        </>
      );
    case 'video-production':
      return (
        <>
          Cinematic Storytelling &amp; Fast-Paced Video That{' '}
          <span className={styles.heroHighlightGradient}>
            Captures Attention.
          </span>
        </>
      );
    case 'email-marketing':
      return (
        <>
          High-Converting Email Workflows That Drive{' '}
          <span className={styles.heroHighlightGradient}>
            Predictable Repeat Revenue.
          </span>
        </>
      );
    case 'ai-automation':
      return (
        <>
          Automate Repetitive Business Workflows with{' '}
          <span className={styles.heroHighlightGradient}>
            Practical AI Engineering.
          </span>
        </>
      );
    case 'business-software':
      return (
        <>
          Tailored Business Software Built to{' '}
          <span className={styles.heroHighlightGradient}>
            Run Your Operations Flawlessly.
          </span>
        </>
      );
    default:
      return tagline;
  }
}

function getCategoryWatermark(slug: string, shortTitle: string) {
  switch (slug) {
    case 'digital-marketing': return 'DIGITAL MARKETING';
    case 'seo': return 'SEARCH ENGINE OPTIMIZATION';
    case 'paid-advertising': return 'PAID ADVERTISING';
    case 'social-media-marketing': return 'SOCIAL MEDIA';
    case 'website-design': return 'WEBSITE DESIGN';
    case 'website-development': return 'WEB DEVELOPMENT';
    case 'ecommerce-development': return 'ECOMMERCE SYSTEMS';
    case 'branding': return 'BRANDING & IDENTITY';
    case 'video-production': return 'VIDEO PRODUCTION';
    case 'email-marketing': return 'EMAIL MARKETING';
    case 'ai-automation': return 'AI AUTOMATION';
    case 'business-software': return 'BUSINESS SOFTWARE';
    default: return shortTitle.toUpperCase();
  }
}

function getCategoryAgencyPill(slug: string) {
  switch (slug) {
    case 'digital-marketing': return 'Data-Driven Digital Growth Agency';
    case 'seo': return 'Top-Ranked Search Engine Optimization Agency';
    case 'paid-advertising': return 'Premier Google Ads & PPC Agency';
    case 'social-media-marketing': return 'High-Growth Social Media Agency';
    case 'website-design': return 'Award-Winning UI/UX & Web Design Studio';
    case 'website-development': return 'Full-Stack Web Engineering Agency';
    case 'ecommerce-development': return 'Enterprise E-Commerce Architects';
    case 'branding': return 'Strategic Brand Identity & Creative Studio';
    case 'video-production': return 'Cinematic Video Production Studio';
    case 'email-marketing': return 'Lifecycle Retention & Email Agency';
    case 'ai-automation': return 'Autonomous AI Systems & Workflow Engineers';
    case 'business-software': return 'Custom Enterprise Software Lab';
    default: return 'Data-Driven Digital Growth Agency';
  }
}

function getCategoryHeroGraphic(slug: string) {
  switch (slug) {
    case 'digital-marketing':
      return '/assets/images/digital-marketing-funnel-3d.png';
    case 'seo':
      return '/assets/images/service-seo-graphic.png';
    case 'paid-advertising':
      return '/assets/images/service-performance-graphic.png';
    case 'social-media-marketing':
      return '/assets/images/digital-marketing-funnel-3d.png';
    case 'website-design':
      return '/assets/images/service-web-dev-graphic.png';
    case 'website-development':
      return '/assets/images/service-web-dev-graphic.png';
    case 'ecommerce-development':
      return '/assets/images/service-ecommerce-graphic.png';
    case 'branding':
      return '/assets/images/service-branding-graphic.png';
    case 'video-production':
      return '/assets/images/digital-marketing-funnel-3d.png';
    case 'email-marketing':
      return '/assets/images/service-performance-graphic.png';
    case 'ai-automation':
      return '/assets/images/cta-laptop-3d.png';
    case 'business-software':
      return '/assets/images/service-business-graphic.png';
    default:
      return '/assets/images/service-performance-graphic.png';
  }
}

// Generate static routes for all 12 parent categories across all active locales
export async function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    servicesMasterData.map((c) => ({
      locale,
      category: c.slug,
    }))
  );
}

// Search-optimized Dynamic Metadata for Google & AI Overviews (SGE)
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const liveCatalog = await getLiveServicesCatalogAsync();
  const categoryData = liveCatalog.find((c) => c.slug === category) || servicesMasterData.find((c) => c.slug === category);

  if (!categoryData) {
    return { title: 'Service | Zaviroq' };
  }

  const canonicalUrl = `https://www.zaviroq.com/services/${categoryData.slug}`;
  // Never ship a page without a title/description, even if the CMS entry is missing them
  const metaTitle = categoryData.metaTitle || fallbackServiceTitle(categoryData.shortTitle || categoryData.title);
  const metaDesc = categoryData.metaDesc || categoryData.heroSub;

  return {
    title: {
      absolute: metaTitle,
    },
    description: metaDesc,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: metaTitle,
      description: metaDesc,
      url: canonicalUrl,
      siteName: 'Zaviroq',
      locale: 'en_IN',
      type: 'website',
      images: [
        {
          url: 'https://www.zaviroq.com/assets/images/service-performance-graphic.png',
          width: 1200,
          height: 630,
          alt: `${categoryData.title} - Zaviroq Mangalore`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: metaTitle,
      description: metaDesc,
      images: ['https://www.zaviroq.com/assets/images/service-performance-graphic.png'],
    },
    robots: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const liveCatalog = await getLiveServicesCatalogAsync();
  const data: ParentCategoryItem | undefined = liveCatalog.find((c) => c.slug === category) || servicesMasterData.find((c) => c.slug === category);

  if (!data) {
    notFound();
  }

  const enhanced = categoryEnhancedData[data.slug] || categoryEnhancedData['digital-marketing'];
  // "SEO Services" → name "SEO Services", topic "SEO" (used in plain, keyword-led headings)
  const names = serviceNames(data.shortTitle || data.title);
  const extras = data as unknown as ServiceExtrasData;
  const extrasHeader: SectionHeaderClasses = {
    sectionHeader: styles.sectionHeader,
    eyebrow: styles.productionEyebrowPill,
    sectionTitle: styles.sectionTitle,
    sectionSubtitle: styles.sectionSubtitle,
    gradient: styles.heroHighlightGradient,
  };

  // Schema.org Structured Data
  const jsonLdProfessionalService = {
    '@context': 'https://schema.org',
    '@type': ['ProfessionalService', 'LocalBusiness'],
    '@id': `https://www.zaviroq.com/services/${data.slug}/#organization`,
    name: `Zaviroq - ${data.shortTitle} Agency in Mangalore`,
    parentOrganization: { '@id': BUSINESS.orgId },
    url: `https://www.zaviroq.com/services/${data.slug}`,
    logo: BUSINESS.logo,
    image: 'https://www.zaviroq.com/assets/images/service-performance-graphic.png',
    description: data.metaDesc,
    telephone: BUSINESS.telephone,
    email: BUSINESS.email,
    priceRange: BUSINESS.priceRange,
    openingHoursSpecification: BUSINESS.openingHoursSpecification,
    address: BUSINESS.address,
    areaServed: [
      { '@type': 'City', name: 'Mangalore' },
      { '@type': 'City', name: 'Udupi' },
      { '@type': 'City', name: 'Surathkal' },
      { '@type': 'AdministrativeArea', name: 'Karnataka' },
      { '@type': 'Country', name: 'India' },
      { '@type': 'Country', name: 'United Arab Emirates' },
      { '@type': 'Country', name: 'Saudi Arabia' },
      { '@type': 'Country', name: 'Qatar' },
    ],
    knowsAbout: data.keywords,
  };

  const jsonLdService = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `https://www.zaviroq.com/services/${data.slug}/#service`,
    name: data.title,
    url: `https://www.zaviroq.com/services/${data.slug}`,
    serviceType: data.title,
    description: data.metaDesc,
    provider: {
      '@id': `https://www.zaviroq.com/services/${data.slug}/#organization`,
    },
    areaServed: [
      { '@type': 'City', name: 'Mangalore' },
      { '@type': 'AdministrativeArea', name: 'Karnataka' },
      { '@type': 'Country', name: 'India' },
      { '@type': 'Country', name: 'United Arab Emirates' },
      { '@type': 'Country', name: 'Saudi Arabia' },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${data.title} Modules`,
      itemListElement: data.subservices.map((sub) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: sub.title,
          description: sub.shortDesc,
          url: `https://www.zaviroq.com/services/${data.slug}/${sub.slug}`,
        },
      })),
    },
  };

  const jsonLdFaq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: data.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a,
      },
    })),
  };

  const jsonLdBreadcrumbs = {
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
        name: 'Services',
        item: 'https://www.zaviroq.com/services',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: data.shortTitle,
        item: `https://www.zaviroq.com/services/${data.slug}`,
      },
    ],
  };

  return (
    <div className={styles.page}>
      {/* Schema.org Injections */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdProfessionalService) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdService) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumbs) }} />

      {/* Atmospheric Glows */}
      <div className={styles.bgGlow1} />
      <div className={styles.bgGlow2} />
      <div className={styles.gridPattern} />

      {/* ── HERO SECTION (2-Column Architecture Matching User Mockup) ── */}
      <RevealOnScroll delay={50} yOffset={25}>
        <section className={styles.heroSection}>
          <div className={styles.watermarkBg} aria-hidden="true">
            {getCategoryWatermark(data.slug, data.shortTitle)}
          </div>

          {/* Breadcrumb Navigation - Properly Inside Hero Container */}
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight size={13} className={styles.breadcrumbSep} />
            <Link href="/services">Services</Link>
            <ChevronRight size={13} className={styles.breadcrumbSep} />
            <span className={styles.breadcrumbCurrent}>{data.shortTitle}</span>
          </nav>

          {/* Top Eyebrow Pills Row */}
          <div className={styles.heroEyebrowRow}>
            <p className={styles.eyebrowPill}>
              <Sparkles size={14} />
              <span>{(data as any).agencyPill || getCategoryAgencyPill(data.slug)}</span>
            </p>

            {/* Keyword H1, derived from the page's meta title */}
            <h1 className={styles.eyebrowPill}>
              <Crosshair size={14} />
              <span>{keywordHeading(data.metaTitle, data.shortTitle || data.title)}</span>
            </h1>
          </div>

          {/* 2-Column Hero Grid: Left Content + Right 3D Funnel Artwork */}
          <div className={styles.heroGridTwoCol}>
            <div className={styles.heroContentLeft}>
              <div className={styles.heroTitleTwoCol}>
                {(data as any).headline ? (data as any).headline : getCategoryHeadline(data.slug, data.tagline)}
              </div>

              <p className={styles.heroSubTwoCol}>
                {data.heroSub}
              </p>

              <div className={styles.heroBtnRow}>
                <Link href="/contact" className={styles.heroBtnSchedule}>
                  <Calendar size={18} />
                  <span>Schedule Strategic Consultation</span>
                  <ArrowRight size={18} />
                </Link>
                <a href="#pillars" className={styles.heroBtnExplore}>
                  <Layers size={16} />
                  <span>Explore Pillars</span>
                </a>
              </div>
            </div>

            <div className={styles.heroVisualContainer}>
              <div className={styles.heroVisualGlow} />
              <img 
                src={(data as any).image || getCategoryHeroGraphic(data.slug)}
                alt={`Zaviroq ${data.shortTitle} Architecture Mangalore`}
                className={styles.funnelImg}
              />
            </div>
          </div>

          {/* 4 Impact Statistics Floating Bar */}
          {data.stats && data.stats.length > 0 && (
            <div className={styles.statsFloatingBar}>
              {data.stats.map((stat, i) => {
                const getStatIcon = (index: number) => {
                  switch (index) {
                    case 0: return <BarChart3 size={22} />;
                    case 1: return <Layers size={22} />;
                    case 2: return <Zap size={22} />;
                    case 3: return <Target size={22} />;
                    default: return <Sparkles size={22} />;
                  }
                };

                return (
                  <div key={i} className={styles.statColItem}>
                    <div className={styles.statHeaderRow}>
                      <div className={styles.statIconBadge}>
                        {getStatIcon(i)}
                      </div>
                      <div className={styles.statHeadingGroup}>
                        <div className={styles.statColNumber}>{stat.number}</div>
                        <div className={styles.statColLabel}>{stat.label}</div>
                      </div>
                    </div>
                    <div className={styles.statColDesc}>{stat.desc}</div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </RevealOnScroll>

      {/* ── GOOGLE AI OVERVIEW / ENTERPRISE-GRADE OVERVIEW CARD ── */}
      <RevealOnScroll delay={80} yOffset={30}>
        <CategoryAiOverviewBox 
          definition={(data as any).sgeDirectAnswer || enhanced.sgeDirectAnswer}
          serviceTitle={data.shortTitle}
          keyTakeaways={(data as any).keyTakeaways || enhanced.keyTakeaways}
          overviewFeatures={(data as any).overviewFeatures || enhanced.overviewFeatures}
          graphicUrl={(data as any).aiOverviewImage || "/assets/images/digital-marketing-laptop-3d.png"}
        />
      </RevealOnScroll>

      {/* ── CORE ENGINEERING PILLARS (Matches User Mockup) ── */}
      <RevealOnScroll delay={80} yOffset={30}>
        <section id="pillars" className={styles.sectionHeader}>
          <div className={styles.productionEyebrowPill}>
            <Layers size={14} />
            <span>PRODUCTION FRAMEWORK</span>
          </div>
          <h2 className={styles.sectionTitle}>
            How We Deliver{' '}
            <span className={styles.heroHighlightGradient}>
              {names.name}
            </span>
          </h2>
          <p className={styles.sectionSubtitle}>
            The four parts of our {names.topic} work, from strategy and setup to reporting on results.
          </p>
        </section>

        <CategoryPillarsTabs pillars={(data as any).pillars || enhanced.pillars} serviceTitle={data.shortTitle} />
      </RevealOnScroll>

      {/* ── SUB-SERVICES CAROUSEL (Matches User Mockup) ── */}
      <RevealOnScroll delay={80} yOffset={30}>
        <section id="subservices" className={styles.sectionHeader}>
          <div className={styles.productionEyebrowPill}>
            <Box size={14} />
            <span>SPECIALIZED CAPABILITIES</span>
          </div>
          <h2 className={styles.sectionTitle}>
            Our{' '}
            <span className={styles.heroHighlightGradient}>
              {names.name}
            </span>{' '}
            in Mangalore
          </h2>
          <p className={styles.sectionSubtitle}>
            Choose a single service or combine them. Each one has its own page with what&apos;s included and how it works.
          </p>
        </section>

        <CategoryModulesCarousel
          subservices={data.subservices}
          parentSlug={data.slug}
        />
      </RevealOnScroll>

      {/* ── OPTIONAL: PRICING + CLIENT RESULTS (shown only when filled in the admin panel) ── */}
      <ServiceExtras extras={extras} names={names} header={extrasHeader} slot="top" />

      {/* ── DIAGNOSTIC MATRIX: TRADITIONAL AGENCIES VS ZAVIROQ (Matches Image 1) ── */}
      <RevealOnScroll delay={80} yOffset={30}>
        <section className={styles.sectionHeader}>
          <div className={styles.productionEyebrowPill}>
            <Scale size={14} />
            <span>MARKET COMPARISON</span>
          </div>
          <h2 className={styles.sectionTitle}>
            Why Choose Zaviroq for{' '}
            <span className={styles.heroHighlightGradient}>
              {names.name}
            </span>
          </h2>
          <p className={styles.sectionSubtitle}>
            How our approach compares with what many businesses in Mangalore get from a typical agency.
          </p>
        </section>

        <CategoryDiagnosticMatrix rows={(data as any).comparisonRows || enhanced.comparisonRows} />
      </RevealOnScroll>

      {/* ── OUTCOMES: ENGINEERED FOR REVENUE (Matches Image 2) ── */}
      <RevealOnScroll delay={80} yOffset={30}>
        <section className={styles.sectionHeader}>
          <div className={styles.productionEyebrowPill}>
            <Zap size={14} />
            <span>WHY REGIONAL LEADERS CHOOSE ZAVIROQ</span>
          </div>
          <h2 className={styles.sectionTitle}>
            Common {names.topic}{' '}
            <span className={styles.heroHighlightGradient}>
              Problems We Solve
            </span>
          </h2>
          <p className={styles.sectionSubtitle}>
            The issues businesses most often bring to us, and how we fix each one.
          </p>
        </section>

        <div className={styles.outcomesTargetContainer}>
          {/* Left Column: 2 Cards */}
          <div className={styles.outcomesColLeft}>
            {data.outcomes.slice(0, 2).map((item, idx) => {
              const getOutcomeIcon = (i: number) => {
                if (i === 0) return <Megaphone size={20} />;
                return <Layers size={20} />;
              };

              return (
                <div key={idx} className={styles.targetOutcomeCard}>
                  <div className={styles.targetOutcomeHeader}>
                    <div className={styles.targetIconBadge}>
                      {getOutcomeIcon(idx)}
                    </div>
                    <h3 className={styles.targetCardTitle}>{item.title}</h3>
                  </div>
                  <p className={styles.targetCardDesc}>{item.desc}</p>
                  <div className={styles.targetFixPill}>
                    <Check size={14} className={styles.targetCheckIcon} />
                    <span>{item.fix}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Center Column: 3D Bullseye Dartboard Visual */}
          <div className={styles.outcomesCenterVisual}>
            <div className={styles.dartboardConnectorLeftTop} />
            <div className={styles.dartboardConnectorLeftBottom} />
            <div className={styles.dartboardConnectorRightTop} />
            <div className={styles.dartboardConnectorRightBottom} />
            <img 
              src={(data as any).outcomesImage || "/assets/images/digital-marketing-dartboard-3d.png"} 
              alt="Engineered for Revenue Target Zaviroq" 
              className={styles.dartboardImg}
            />
          </div>

          {/* Right Column: 2 Cards */}
          <div className={styles.outcomesColRight}>
            {data.outcomes.slice(2, 4).map((item, idx) => {
              const getOutcomeIcon = (i: number) => {
                if (i === 0) return <Crown size={20} />;
                return <TrendingUp size={20} />;
              };

              return (
                <div key={idx} className={styles.targetOutcomeCard}>
                  <div className={styles.targetOutcomeHeader}>
                    <div className={styles.targetIconBadge}>
                      {getOutcomeIcon(idx)}
                    </div>
                    <h3 className={styles.targetCardTitle}>{item.title}</h3>
                  </div>
                  <p className={styles.targetCardDesc}>{item.desc}</p>
                  <div className={styles.targetFixPill}>
                    <Check size={14} className={styles.targetCheckIcon} />
                    <span>{item.fix}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </RevealOnScroll>

      {/* ── OPTIONAL: INDUSTRIES + AREAS SERVED (shown only when filled in the admin panel) ── */}
      <ServiceExtras extras={extras} names={names} header={extrasHeader} slot="bottom" />

      {/* ── FREQUENTLY ASKED QUESTIONS (Matches Image 3) ── */}
      <RevealOnScroll delay={80} yOffset={30}>
        <section className={styles.sectionHeader}>
          <div className={styles.productionEyebrowPill}>
            <MessageSquare size={14} />
            <span>CLEAR ANSWERS</span>
          </div>
          <h2 className={styles.sectionTitle}>
            {names.topic}{' '}
            <span className={styles.heroHighlightGradient}>
              FAQs
            </span>
          </h2>
          <p className={styles.sectionSubtitle}>
            Everything you need to know about our approach, delivery model, and commercial outcomes.
          </p>
        </section>

        <div className={styles.faqTwoColWrapper}>
          <div className={styles.faqGraphicLeftCol}>
            <img 
              src={(data as any).faqImage || "/assets/images/digital-marketing-faq-3d.png"} 
              alt="FAQ Strategy Help Zaviroq" 
              className={styles.faq3dBubbleImg}
            />
          </div>
          <div className={styles.faqAccordionRightCol}>
            <CategoryFaqAccordion faqs={data.faqs} />
          </div>
        </div>
      </RevealOnScroll>

      {/* ── STRATEGIC CONSULTATION CTA (Matches Image 3) ── */}
      <RevealOnScroll delay={80} yOffset={30}>
        <div className={styles.ctaBannerContainer}>
          <div className={styles.ctaBannerGrid}>
            <div className={styles.ctaBannerLeft}>
              <div className={styles.ctaBannerEyebrow}>
                <Rocket size={14} />
                <span>{(data as any).ctaEyebrow || 'TAKE THE NEXT STEP'}</span>
              </div>
              <h2 className={styles.ctaBannerTitle}>
                {(data as any).ctaTitle || 'Ready to Accelerate Your Commercial Growth?'}
              </h2>
              <p className={styles.ctaBannerText}>
                {(data as any).ctaDesc || 'Speak directly with our strategy team in Mangalore. We\'ll analyse your current digital footprint, identify growth opportunities, and design a clear execution roadmap tailored to your business.'}
              </p>
              <Link href="/contact" className={styles.ctaBannerButton}>
                <span>{(data as any).ctaButtonText || 'Request Your Strategic Consultation'}</span>
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className={styles.ctaBannerRight}>
              <img 
                src={(data as any).ctaImage || "/assets/images/digital-marketing-cta-stage-3d.png"} 
                alt="Accelerate Commercial Growth Zaviroq" 
                className={styles.ctaStageGraphic}
              />
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </div>
  );
}
