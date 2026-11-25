/**
 * Default stat bars for service pages that don't have their own in the CMS.
 * Only factual statements about how Zaviroq works — no unproven result numbers.
 * Add real, provable results per service in Admin → Services instead.
 */

export const MARKETING_SERVICES = new Set(['digital-marketing', 'seo', 'paid-advertising', 'social-media-marketing', 'email-marketing']);

export function honestStats(parentSlug: string) {
  return MARKETING_SERVICES.has(parentSlug)
    ? [
        { number: 'Free', label: 'Consultation', desc: 'We review where you are now and recommend the right next steps' },
        { number: 'Monthly', label: 'Clear reporting', desc: 'What we did, what it achieved and what comes next' },
        { number: 'Mangaluru', label: 'Local team', desc: 'Meet us in person or work with us remotely' },
        { number: '30 days', label: 'Notice to cancel', desc: 'No long lock-in: plans run month to month' },
      ]
    : [
        { number: 'Free', label: 'Consultation', desc: 'We review your idea and recommend the right approach' },
        { number: 'Fixed', label: 'Clear quote', desc: 'Scope, price and timeline agreed before we start' },
        { number: 'Included', label: 'Handover training', desc: 'We show you how to use and manage what we deliver' },
        { number: 'Mangaluru', label: 'Local team', desc: 'Meet us in person or work with us remotely' },
      ];
}

export function honestFloatingMetric(parentSlug: string) {
  return { val: 'Free', label: MARKETING_SERVICES.has(parentSlug) ? 'Strategy consultation' : 'Project consultation' };
}
