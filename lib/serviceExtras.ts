/**
 * Optional content blocks for service pages (category and sub-service).
 * Stored on the service's entry in the services catalog and edited in
 * Admin → Services → "💰 Pricing, Results & Areas". Each block renders only
 * when it has content, so an empty block never shows a half-finished section.
 */

export interface PricingPlan {
  name: string;          // e.g. "Local SEO Starter"
  price: string;         // display text, e.g. "₹12,000" or "From ₹8,000"
  period?: string;       // e.g. "/month", "one-time"
  features: string[];
  highlight?: boolean;   // marks the recommended plan
}

export interface CaseStudy {
  title: string;         // e.g. "Dental clinic in Kadri"
  industry?: string;
  result: string;        // the headline outcome, e.g. "3x more calls in 4 months"
  desc?: string;
  link?: string;         // optional internal link to a portfolio item
}

export interface IndustryItem {
  name: string;
  desc?: string;
}

export interface ServiceExtras {
  pricing?: {
    heading?: string;
    intro?: string;
    plans?: PricingPlan[];
    note?: string;       // e.g. "Prices exclude GST. Ad spend is paid directly to Google."
  };
  caseStudies?: CaseStudy[];
  industries?: IndustryItem[];
  areasServed?: {
    intro?: string;
    areas?: string[];
  };
}

/** "SEO Services" → { name: "SEO Services", topic: "SEO" }; "Social Media" → { name: "Social Media Services", topic: "Social Media" } */
export function serviceNames(shortTitle: string) {
  const clean = (shortTitle || '').trim();
  const topic = clean.replace(/\s+Services$/i, '');
  const name = /services$/i.test(clean) ? clean : `${clean} Services`;
  return { name, topic };
}

export const hasPricing = (e?: ServiceExtras) => !!e?.pricing?.plans?.some((p) => p.name && p.price);
export const hasCaseStudies = (e?: ServiceExtras) => !!e?.caseStudies?.some((c) => c.title && c.result);
export const hasIndustries = (e?: ServiceExtras) => !!e?.industries?.some((i) => i.name);
export const hasAreas = (e?: ServiceExtras) => !!e?.areasServed?.areas?.some(Boolean);
