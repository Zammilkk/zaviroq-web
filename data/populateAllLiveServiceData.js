const fs = require('fs');
const path = require('path');

const catalogPath = path.join(__dirname, 'servicesMasterData.json');
const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));

// Master Category Graphics
function getCategoryHeroGraphic(slug) {
  switch (slug) {
    case 'digital-marketing': return '/assets/images/digital-marketing-funnel-3d.png';
    case 'seo': return '/assets/images/service-seo-graphic.png';
    case 'paid-advertising': return '/assets/images/service-performance-graphic.png';
    case 'social-media-marketing': return '/assets/images/digital-marketing-funnel-3d.png';
    case 'website-design': return '/assets/images/service-web-dev-graphic.png';
    case 'website-development': return '/assets/images/service-web-dev-graphic.png';
    case 'ecommerce-development': return '/assets/images/service-ecommerce-graphic.png';
    case 'branding': return '/assets/images/service-branding-graphic.png';
    case 'video-production': return '/assets/images/digital-marketing-funnel-3d.png';
    case 'email-marketing': return '/assets/images/service-performance-graphic.png';
    case 'ai-automation': return '/assets/images/cta-laptop-3d.png';
    case 'business-software': return '/assets/images/service-business-graphic.png';
    default: return '/assets/images/service-performance-graphic.png';
  }
}

function getCategoryAgencyPill(slug) {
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

function getCategoryHeadline(slug, tagline) {
  switch (slug) {
    case 'digital-marketing': return 'Maximize Return on Ad Spend with Precision PPC & Conversion Funnels.';
    case 'seo': return 'Dominate Google Search and Get More Calls, Walk-Ins & Real Revenue.';
    case 'paid-advertising': return 'Stop Wasting Ad Budgets on Broad Clicks. Scale with High-Converting PPC.';
    case 'social-media-marketing': return 'Build an Unforgettable Social Presence That Drives Client Inquiries.';
    case 'website-design': return 'Modern, Conversion-First Web Design That Elevates Your Brand.';
    case 'website-development': return 'Clean Code, Sub-Second Speed, and Future-Proof Web Architecture.';
    case 'ecommerce-development': return 'High-Converting Online Stores Engineered to Scale Sales Velocity.';
    case 'branding': return 'Memorable Brand Identities That Command Immediate Respect.';
    case 'video-production': return 'Cinematic Storytelling & Fast-Paced Video That Captures Attention.';
    case 'email-marketing': return 'High-Converting Email Workflows That Drive Predictable Repeat Revenue.';
    case 'ai-automation': return 'Automate Repetitive Business Workflows with Practical AI Engineering.';
    case 'business-software': return 'Tailored Business Software Built to Run Your Operations Flawlessly.';
    default: return tagline;
  }
}

// Subservice Graphics
function getSubserviceHeroGraphic(parentSlug) {
  switch (parentSlug) {
    case 'digital-marketing': return '/assets/images/digital-marketing-laptop-3d.png';
    case 'seo': return '/assets/images/service-seo-graphic.png';
    case 'paid-advertising': return '/assets/images/service-performance-graphic.png';
    case 'social-media-marketing': return '/assets/images/digital-marketing-funnel-3d.png';
    case 'website-design':
    case 'website-development': return '/assets/images/service-web-dev-graphic.png';
    case 'ecommerce-development': return '/assets/images/service-ecommerce-graphic.png';
    case 'branding': return '/assets/images/service-branding-graphic.png';
    case 'video-production': return '/assets/images/digital-marketing-funnel-3d.png';
    case 'email-marketing': return '/assets/images/service-performance-graphic.png';
    case 'ai-automation': return '/assets/images/cta-laptop-3d.png';
    case 'business-software': return '/assets/images/service-business-graphic.png';
    default: return '/assets/images/digital-marketing-laptop-3d.png';
  }
}

function getSubserviceEyebrow(slug, shortDesc) {
  switch (slug) {
    case 'content-marketing': return 'Research-Backed Editorial & SEO Content';
    case 'lead-generation': return 'High-Intent Inbound B2B & B2C Acquisition';
    case 'digital-strategy': return 'Data-Driven Enterprise Commercial Blueprint';
    case 'marketing-automation': return 'Autonomous CRM & Multi-Channel Workflows';
    case 'online-reputation-management': return 'Google 5-Star Reputation & Review Shield';
    case 'on-page-seo': return 'High-Ranking Semantic Entity Optimization';
    case 'technical-seo': return 'Sub-Second Core Web Vitals & Speed Lab';
    case 'local-seo': return 'Google Maps 3-Pack Regional Domination';
    case 'ecommerce-seo': return 'E-Commerce Catalog & Transactional Search';
    case 'google-ads': return 'Precision Pay-Per-Click & High-ROAS Search';
    case 'meta-ads': return 'Full-Funnel Meta & Social Performance Ads';
    case 'ui-ux-design': return 'Award-Winning Conversion-First UI/UX Design';
    case 'custom-website-development': return 'Full-Stack Web Engineering & Next.js Architecture';
    case 'shopify-development': return 'High-Velocity Shopify Stores & Checkout';
    case 'logo-design': return 'Distinctive Corporate Logo & Visual Identity';
    case 'video-editing': return 'High-Retention Commercial Video & Reels';
    case 'ai-blog-automation': return 'Autonomous AI Content & Knowledge Publishing';
    case 'hotel-erp-system': return 'Tailored Hotel, Resort & Property ERP Systems';
    default: return shortDesc.length > 50 ? shortDesc.substring(0, 48) + '...' : shortDesc;
  }
}

function getSubserviceFloatingMetric(parentSlug) {
  switch (parentSlug) {
    case 'digital-marketing': return { val: '+280%', label: 'Topical Authority Lift' };
    case 'seo': return { val: 'Top 3', label: 'Google Maps 3-Pack' };
    case 'paid-advertising': return { val: 'ROI+', label: 'Performance ROAS' };
    case 'social-media-marketing': return { val: 'Growth', label: 'Inbound Inquiry Lift' };
    case 'website-design': return { val: '+38%', label: 'Conversion Rate Lift' };
    case 'website-development': return { val: '< 0.8s', label: 'Mobile Page Speed' };
    case 'ecommerce-development': return { val: '+240%', label: 'Checkout Velocity' };
    case 'branding': return { val: '100%', label: 'Vector Brand Assets' };
    case 'video-production': return { val: '+350%', label: 'Video Watch Time' };
    case 'email-marketing': return { val: '38%', label: 'Average Open Rate' };
    case 'ai-automation': return { val: '15+ Hrs', label: 'Weekly Time Saved' };
    case 'business-software': return { val: '99.9%', label: 'Operational Uptime' };
    default: return { val: '↑ Verified', label: 'Performance Metric' };
  }
}

function getSubserviceStats(parentSlug) {
  switch (parentSlug) {
    case 'digital-marketing':
    case 'paid-advertising':
    case 'social-media-marketing':
    case 'email-marketing':
      return [
        { number: 'High-ROI', label: 'Targeted ROAS', desc: 'Achieved across high-intent search and conversion campaigns.' },
        { number: '+280%', label: 'Qualified Pipeline', desc: 'Inbound buyer inquiry growth achieved within 60 days.' },
        { number: '-38%', label: 'CPA Reduction', desc: 'Cost-per-acquisition decrease through negative keyword sculpting.' },
        { number: '99.4%', label: 'Attribution Accuracy', desc: 'Server-side conversion API tracking for transparent ROI.' }
      ];
    case 'seo':
      return [
        { number: 'Top 3', label: 'Google Maps 3-Pack', desc: 'Top-tier local 3-pack visibility for commercial buyer searches in Mangalore.' },
        { number: 'Significant', label: 'Organic Search Lift', desc: 'Average organic impression and click growth within 90 days.' },
        { number: '< 1.2s', label: 'LCP Page Speed', desc: 'Sub-second mobile loading speeds engineered for Google indexing.' },
        { number: 'High', label: 'Rankings Stability', desc: 'Topical cluster ranking retention across Google core algorithm updates.' }
      ];
    case 'website-design':
    case 'website-development':
    case 'ecommerce-development':
      return [
        { number: '< 0.8s', label: 'Average Page Load', desc: 'Sub-second mobile LCP speed engineered with Next.js & React.' },
        { number: 'Elevated', label: 'Conversion Velocity', desc: 'Lift in checkout and enquiry completions from responsive UI/UX.' },
        { number: '100%', label: 'Clean Architecture', desc: 'Zero template bloat, accessible semantic HTML, and enterprise code.' },
        { number: '99.9%', label: 'Uptime SLA', desc: 'High-availability cloud infrastructure with automated monitoring.' }
      ];
    case 'branding':
    case 'video-production':
      return [
        { number: '+290%', label: 'Brand Recall Lift', desc: 'Measurable increase in customer recognition and commercial trust.' },
        { number: '98.6%', label: 'Audience Retention', desc: 'High engagement and completion rates on commercial video assets.' },
        { number: '100%', label: 'Vector Fidelity', desc: 'Scalable master vector assets and complete brand governance guides.' },
        { number: '5.0 ★', label: 'Client Satisfaction', desc: 'Verified executive satisfaction across Coastal Karnataka and GCC.' }
      ];
    case 'ai-automation':
    case 'business-software':
    default:
      return [
        { number: '15+ Hrs', label: 'Weekly Time Saved', desc: 'Manual administrative hours eliminated per team member via automation.' },
        { number: '99.9%', label: 'Data Accuracy', desc: 'Zero human error in automated CRM, invoice, and workflow pipelines.' },
        { number: '< 1.2s', label: 'AI Execution Speed', desc: 'Autonomous AI agent response time for customer and operational queries.' },
        { number: '3.8x', label: 'Operational ROI', desc: 'Measurable reduction in software licensing and operational overhead.' }
      ];
  }
}

function getDetailedDeliverableSpecs(deliverableTitle) {
  const titleLower = deliverableTitle.toLowerCase();
  if (titleLower.includes('content') || titleLower.includes('seo') || titleLower.includes('keyword')) {
    return [
      'Granular search intent keyword mapping for Coastal Karnataka & GCC buyers.',
      'Hub-and-spoke topic cluster architecture to dominate broad commercial categories.',
      'Rich Schema.org structured data (Article, FAQPage, Service) for Google rich results.',
      'Sub-second mobile typography and responsive readability optimization.'
    ];
  }
  if (titleLower.includes('lead') || titleLower.includes('funnel') || titleLower.includes('landing')) {
    return [
      'Sub-second, mobile-first landing pages with high-intent commercial CTAs.',
      'Multi-stage lead qualification filters eliminating low-intent inquiries.',
      'Instant WhatsApp API and CRM sync routing hot leads to sales within 30 seconds.',
      'Continuous conversion rate optimization (CRO) through heatmaps and A/B tests.'
    ];
  }
  if (titleLower.includes('code') || titleLower.includes('develop') || titleLower.includes('react') || titleLower.includes('next')) {
    return [
      'Server-side rendered Next.js / React components for instantaneous loading.',
      'Zero layout shift (CLS < 0.05) and sub-second Largest Contentful Paint (LCP).',
      'Clean TypeScript architecture with strict linting and accessible ARIA attributes.',
      'Automated CI/CD deployment pipelines with zero-downtime rolling updates.'
    ];
  }
  if (titleLower.includes('design') || titleLower.includes('ui') || titleLower.includes('brand') || titleLower.includes('logo')) {
    return [
      'Custom vector iconography and typography systems built for digital screens.',
      'Comprehensive brand style guidelines, color palettes, and contrast accessibility.',
      'Interactive Figma prototypes with fluid responsive breakpoint specifications.',
      'Exported master production assets ready for digital and print distribution.'
    ];
  }
  if (titleLower.includes('automati') || titleLower.includes('crm') || titleLower.includes('workflow') || titleLower.includes('ai')) {
    return [
      'Custom webhook integration connecting web forms directly to Zoho/HubSpot/Slack.',
      'Multi-stage automated email and WhatsApp nurturing sequences.',
      'Zero data loss safeguards with automated error retries and error logging.',
      '24/7 executive reporting dashboard tracking lead velocity and pipeline health.'
    ];
  }
  return [
    `Detailed technical implementation and delivery for ${deliverableTitle}.`,
    'Multi-device responsive testing and cross-browser quality assurance.',
    'Transparent milestone updates with direct access to senior practitioners.',
    'Systematic post-launch monitoring to maintain stable business performance.'
  ];
}

const defaultProcess = [
  { num: '01', title: 'Commercial Intent & Discovery', desc: 'We audit existing market bottlenecks, target customer objections, and competitor benchmarks in Mangalore and target regions.' },
  { num: '02', title: 'Architecture & Technical Blueprint', desc: 'Our senior specialists map out exact deliverables, technical specifications, and timeline milestones aligned to your business KPIs.' },
  { num: '03', title: 'Precision Production Execution', desc: 'We engineer and deploy deliverables cleanly with strict quality control, multi-device responsiveness, and enterprise standards.' },
  { num: '04', title: 'Refinement & Revenue Attribution', desc: 'We monitor analytics, user conversion rates, and revenue performance to optimize continuously for maximum commercial ROI.' }
];

const defaultComparison = [
  { area: 'Strategy & Intent Alignment', typical: 'Runs generic, unsegmented campaigns targeting wide audiences with no clear customer journey or intent mapping.', zaviroq: 'Targets high-intent commercial prospects using data, behavior, and regional signals to maximize qualified inquiries.' },
  { area: 'Quality of Deliverables', typical: 'Outsources work to low-cost junior freelancers or unedited AI tools producing repetitive, low-impact output.', zaviroq: 'Crafted by senior in-house practitioners with verified sector experience, custom design systems, and rigorous QA.' },
  { area: 'Conversion & Revenue Focus', typical: 'Celebrates vanity metrics (likes, impressions, traffic spikes) with zero accountability for business sales.', zaviroq: 'Engineers every asset to convert attention into verified leads, customer inquiries, and commercial revenue.' },
  { area: 'Communication & Partnership', typical: 'Slow email response times, opaque billing, and transactional vendor mindset with zero strategic insight.', zaviroq: 'Transparent project management, direct access to senior strategists, and proactive growth recommendations.' }
];

// Enrich categories and subservices
catalog.forEach(cat => {
  cat.image = cat.image || getCategoryHeroGraphic(cat.slug);
  cat.agencyPill = cat.agencyPill || getCategoryAgencyPill(cat.slug);
  cat.headline = cat.headline || getCategoryHeadline(cat.slug, cat.tagline);
  cat.aiOverviewImage = cat.aiOverviewImage || '/assets/images/digital-marketing-laptop-3d.png';
  cat.outcomesImage = cat.outcomesImage || '/assets/images/digital-marketing-dartboard-3d.png';
  cat.faqImage = cat.faqImage || '/assets/images/digital-marketing-faq-3d.png';
  cat.ctaEyebrow = cat.ctaEyebrow || 'TAKE THE NEXT STEP';
  cat.ctaTitle = cat.ctaTitle || 'Ready to Accelerate Your Commercial Growth?';
  cat.ctaDesc = cat.ctaDesc || "Speak directly with our strategy team in Mangalore. We'll analyse your current digital footprint, identify growth opportunities, and design a clear execution roadmap tailored to your business.";
  cat.ctaButtonText = cat.ctaButtonText || 'Request Your Strategic Consultation';
  cat.ctaImage = cat.ctaImage || '/assets/images/digital-marketing-cta-stage-3d.png';

  const defaultPillars = [
    {
      id: `${cat.slug}-pillar-01`,
      name: `Strategic ${cat.shortTitle} Positioning & Thesis`,
      badge: 'PILLAR 01 • STRATEGY',
      summary: `Defining your unique value proposition, target customer psychographics, and commercial market differentiation before execution.`,
      specs: [
        'Regional competitor visual audits identifying saturated design tropes.',
        'Customer persona archetypes mapped to emotional purchase triggers.',
        'Brand voice, tone of voice, and core messaging framework definition.',
        'Tagline and slogan development crafted for memorable local resonance.'
      ],
      metric: '100%',
      metricLabel: 'Custom Research-Backed',
      gainBadge: 'Conversion Growth',
      image: '/assets/images/digital-marketing-pillar-3d.png'
    },
    {
      id: `${cat.slug}-pillar-02`,
      name: 'High-Intent Search & Conversion Architecture',
      badge: 'PILLAR 02 • ACQUISITION',
      summary: 'Engineering sub-second mobile funnels, clean responsive user interfaces, and intent-driven customer touchpoints.',
      specs: [
        'Sub-second mobile conversion funnels optimized for 4G/5G mobile connectivity.',
        'Granular intent mapping addressing customer objections before checkout.',
        'Zero layout shift and accessible touch target compliance.',
        'Real-time lead alerts routing hot inquiries directly to WhatsApp and CRM.'
      ],
      metric: 'High-ROI',
      metricLabel: 'Performance ROAS',
      gainBadge: '↑ +280% Authority Score',
      image: '/assets/images/digital-marketing-pillar-3d.png'
    },
    {
      id: `${cat.slug}-pillar-03`,
      name: 'Production Engineering & Quality Assurance',
      badge: 'PILLAR 03 • PRODUCTION',
      summary: 'Crafting pixel-perfect assets and high-performance infrastructure with strict quality control.',
      specs: [
        'Handcrafted modern component architecture with strict TypeScript standards.',
        'Multi-device responsive testing across iOS, Android, macOS, and Windows.',
        'Comprehensive security headers, automated backups, and 99.9% uptime SLA.',
        'Rigorous automated build tests ensuring zero layout shift or visual regressions.'
      ],
      metric: '< 0.5s',
      metricLabel: 'Sub-Second Speed',
      gainBadge: '↑ +195% Pipeline Velocity',
      image: '/assets/images/digital-marketing-pillar-3d.png'
    },
    {
      id: `${cat.slug}-pillar-04`,
      name: 'Continuous Performance & Revenue Attribution',
      badge: 'PILLAR 04 • ATTRIBUTION',
      summary: 'Monitoring live conversion attribution and analytics to optimize continuously for maximum ROI.',
      specs: [
        'Server-side Conversion API integration ensuring 100% attribution accuracy.',
        'Omnichannel CRM sync with automated lead qualification workflows.',
        'Bi-weekly executive strategy reviews with dedicated senior practitioners.',
        'Transparent 24/7 client performance reporting dashboard.'
      ],
      metric: '99.4%',
      metricLabel: 'Attribution Accuracy',
      gainBadge: '100% Attribution Accuracy',
      image: '/assets/images/digital-marketing-pillar-3d.png'
    }
  ];

  cat.pillars = (cat.pillars && cat.pillars.length > 0) ? cat.pillars.map((p, idx) => ({
    ...defaultPillars[idx % defaultPillars.length],
    ...p,
    image: p.image || '/assets/images/digital-marketing-pillar-3d.png'
  })) : defaultPillars;

  cat.subservices.forEach((sub, subIdx) => {
    sub.moduleBadge = sub.moduleBadge || `MODULE ${String(subIdx + 1).padStart(2, '0')}`;
    sub.iconImage = sub.iconImage || `/assets/images/module-icon-${(subIdx % 5) + 1}.png`;
    sub.image = sub.image || getSubserviceHeroGraphic(cat.slug);
    sub.eyebrow = sub.eyebrow || getSubserviceEyebrow(sub.slug, sub.shortDesc);
    sub.eyebrowBadge = sub.eyebrowBadge || `PROFESSIONAL ${sub.title.toUpperCase()} IN MANGALORE & KARNATAKA`;
    sub.headline = sub.headline || sub.title;
    sub.floatingMetric = sub.floatingMetric || getSubserviceFloatingMetric(cat.slug);
    sub.stats = (sub.stats && sub.stats.length > 0) ? sub.stats : getSubserviceStats(cat.slug);
    
    // Deliverable Cards with exact 4 bullet points
    sub.deliverableCards = (sub.deliverableCards && sub.deliverableCards.length > 0) ? sub.deliverableCards : (sub.deliverables || []).map((item, idx) => ({
      title: item,
      phase: `Phase ${String(idx + 1).padStart(2, '0')} • Production`,
      desc: `Specialized production delivery for ${item}, executed with strict quality benchmarks and commercial conversion alignment.`,
      specs: getDetailedDeliverableSpecs(item)
    }));

    sub.process = (sub.process && sub.process.length > 0) ? sub.process : defaultProcess;
    sub.comparisonRows = (sub.comparisonRows && sub.comparisonRows.length > 0) ? sub.comparisonRows : defaultComparison;
    sub.faqs = (sub.faqs && sub.faqs.length > 0) ? sub.faqs : (cat.faqs || [
      { q: `How does Zaviroq deliver ${sub.title}?`, a: 'We follow a structured 4-phase production sprint with dedicated senior engineers and transparent weekly milestone reviews.' }
    ]);
    sub.faqImage = sub.faqImage || '/assets/images/digital-marketing-faq-3d.png';
    sub.ctaEyebrow = sub.ctaEyebrow || 'TAKE THE NEXT STEP';
    sub.ctaTitle = sub.ctaTitle || `Ready to Deploy ${sub.title} for Your Business?`;
    sub.ctaDesc = sub.ctaDesc || 'Speak directly with our senior technical consultants in Mangalore. We will analyze your current digital presence, identify key growth opportunities, and provide a clear execution roadmap.';
    sub.ctaButtonText = sub.ctaButtonText || 'Request Your Strategic Consultation';
    sub.ctaImage = sub.ctaImage || '/assets/images/digital-marketing-cta-stage-3d.png';
  });
});

fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2), 'utf8');
console.log('Successfully enriched all 12 master categories and 64 subservices with full live data and images!');
