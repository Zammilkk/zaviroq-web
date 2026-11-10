export interface ServiceCardData {
  id: string;
  key?: string;
  categoryKey: string;
  title: string;
  desc: string;
  href: string;
  graphic: string;
}

export const defaultServicesList: ServiceCardData[] = [
  {
    id: 'digital-marketing',
    key: 'digital-marketing',
    categoryKey: 'digital-marketing',
    title: 'Digital Marketing',
    desc: 'Turn searchers into qualified buyers with ROI-focused funnels.',
    href: '/services/digital-marketing',
    graphic: '/assets/images/service-performance-graphic.png',
  },
  {
    id: 'seo',
    key: 'seo',
    categoryKey: 'digital-marketing',
    title: 'SEO Services',
    desc: 'Dominate Google rankings, Local Maps 3-Pack, and organic traffic.',
    href: '/services/seo',
    graphic: '/assets/images/service-seo-graphic.png',
  },
  {
    id: 'paid-advertising',
    key: 'paid-advertising',
    categoryKey: 'digital-marketing',
    title: 'Google & Paid Ads',
    desc: 'High-intent PPC, Meta Ads, and YouTube acquisition campaigns.',
    href: '/services/paid-advertising',
    graphic: '/assets/images/service-performance-graphic.png',
  },
  {
    id: 'social-media-marketing',
    key: 'social-media-marketing',
    categoryKey: 'digital-marketing',
    title: 'Social Media Marketing',
    desc: 'Engaging content, viral reels, and targeted social growth.',
    href: '/services/social-media-marketing',
    graphic: '/assets/images/graphic1.png',
  },
  {
    id: 'website-design',
    key: 'website-design',
    categoryKey: 'web-development',
    title: 'Website Design',
    desc: 'Bespoke UI/UX, conversion landing pages, and corporate redesigns.',
    href: '/services/website-design',
    graphic: '/assets/images/service-web-dev-graphic.png',
  },
  {
    id: 'website-development',
    key: 'website-development',
    categoryKey: 'web-development',
    title: 'Website Development',
    desc: 'Next.js, React, and custom fast websites built for scale.',
    href: '/services/website-development',
    graphic: '/assets/images/service-web-dev-graphic.png',
  },
  {
    id: 'ecommerce-development',
    key: 'ecommerce-development',
    categoryKey: 'web-development',
    title: 'E-commerce Development',
    desc: 'High-converting Shopify, WooCommerce, and custom stores.',
    href: '/services/ecommerce-development',
    graphic: '/assets/images/service-ecommerce-graphic.png',
  },
  {
    id: 'branding',
    key: 'branding',
    categoryKey: 'creative-media',
    title: 'Branding & Design',
    desc: 'Build a memorable visual identity, logos, and corporate profiles.',
    href: '/services/branding',
    graphic: '/assets/images/service-branding-graphic.png',
  },
  {
    id: 'video-production',
    key: 'video-production',
    categoryKey: 'creative-media',
    title: 'Video Production',
    desc: 'High-impact promotional videos, social reels, and corporate edits.',
    href: '/services/video-production',
    graphic: '/assets/images/graphic2.png',
  },
  {
    id: 'email-marketing',
    key: 'email-marketing',
    categoryKey: 'digital-marketing',
    title: 'Email Marketing',
    desc: 'Automated drip flows, newsletter retention, and B2B cold outreach.',
    href: '/services/email-marketing',
    graphic: '/assets/images/graphic3.png',
  },
  {
    id: 'ai-automation',
    key: 'ai-automation',
    categoryKey: 'business-solutions',
    title: 'AI Automation',
    desc: 'Intelligent chatbots, blog automations, and operational workflows.',
    href: '/services/ai-automation',
    graphic: '/assets/images/service-business-graphic.png',
  },
  {
    id: 'business-software',
    key: 'business-software',
    categoryKey: 'business-solutions',
    title: 'Business Software',
    desc: 'Custom ERPs, hotel management systems, and executive dashboards.',
    href: '/services/business-software',
    graphic: '/assets/images/service-business-graphic.png',
  },
];

export const defaultServicesSectionHeader = {
  badge: 'OUR SERVICES',
  titlePrefix: 'End-to-End',
  titleHighlight: 'Digital Solutions',
  description: 'Powerful, creative, and results-driven services to grow your business online.'
};
