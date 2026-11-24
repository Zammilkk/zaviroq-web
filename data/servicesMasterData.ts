// data/servicesMasterData.ts
// Comprehensive Master Registry for all 12 Parent Categories and Sub-services
import servicesMasterDataJson from './servicesMasterData.json';

export interface DeliverableCard {
  title: string;
  phase: string;
  desc: string;
  specs: string[];
}

export interface SubServiceItem {
  slug: string;
  title: string;
  shortDesc: string;
  metaTitle: string;
  metaDesc: string;
  keywords: string;
  heroDesc: string;
  deliverables: string[];
  deliverableCards?: DeliverableCard[];
  specs?: string[];
  image?: string;
  iconImage?: string;
  moduleBadge?: string;
  eyebrow?: string;
  eyebrowBadge?: string;
  headline?: string;
  floatingMetric?: { val: string; label: string };
  stats?: Array<{ number: string; label: string; desc: string }>;
  process?: Array<{ num: string; title: string; desc: string }>;
  comparisonRows?: Array<{ area: string; typical: string; zaviroq: string }>;
  faqs?: Array<{ q: string; a: string }>;
  faqImage?: string;
  ctaEyebrow?: string;
  ctaTitle?: string;
  ctaDesc?: string;
  ctaButtonText?: string;
  ctaImage?: string;
  noIndex?: boolean;
}

export interface ParentCategoryItem {
  slug: string;
  title: string;
  shortTitle: string;
  categoryGroup: 'web-development' | 'digital-marketing' | 'creative-media' | 'business-solutions';
  metaTitle: string;
  metaDesc: string;
  keywords: string[];
  eyebrow: string;
  agencyPill?: string;
  tagline: string;
  headline?: string;
  heroSub: string;
  color: string;
  iconName: string;
  image?: string;
  aiOverviewImage?: string;
  sgeDirectAnswer?: string;
  keyTakeaways?: string[];
  overviewFeatures?: Array<{ title: string; desc: string; icon?: string }>;
  outcomesImage?: string;
  faqImage?: string;
  ctaEyebrow?: string;
  ctaTitle?: string;
  ctaDesc?: string;
  ctaButtonText?: string;
  ctaImage?: string;
  stats: Array<{ number: string; label: string; desc: string }>;
  subservices: SubServiceItem[];
  outcomes: Array<{ title: string; desc: string; fix: string }>;
  pillars?: Array<{ 
    id: string; 
    name: string; 
    badge: string; 
    desc?: string; 
    summary?: string; 
    specs: string[]; 
    metric?: string; 
    metricLabel?: string; 
    gainBadge?: string; 
    image?: string; 
    bullets?: string[];
  }>;
  comparisonRows?: Array<{ area: string; typical: string; zaviroq: string }>;
  roadmap: Array<{ month: string; phase: string; focus: string; highlight: string; milestones: string[] }>;
  faqs: Array<{ q: string; a: string }>;
}

export const servicesMasterData: ParentCategoryItem[] = servicesMasterDataJson as unknown as ParentCategoryItem[];

// Helper functions for easy lookup
export function getAllParentCategories(): ParentCategoryItem[] {
  return servicesMasterData;
}

export function getParentCategoryBySlug(slug: string): ParentCategoryItem | undefined {
  return servicesMasterData.find((c) => c.slug === slug);
}

export function getSubServiceBySlug(parentSlug: string, subSlug: string): { parent: ParentCategoryItem; subservice: SubServiceItem } | undefined {
  const parent = getParentCategoryBySlug(parentSlug);
  if (!parent) return undefined;
  const subservice = parent.subservices.find((s) => s.slug === subSlug);
  if (!subservice) return undefined;
  return { parent, subservice };
}
