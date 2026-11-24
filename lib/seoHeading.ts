/**
 * Builds the keyword H1 for service pages from the page's meta title
 * (managed in the admin panel), so the H1 and <title> always target the
 * same phrase.
 *
 *   "Google Ads Agency in Mangalore | Certified PPC - Zaviroq"
 *     -> "Google Ads Agency in Mangalore"
 *   "Digital Marketing Services | Growth & Performance - Zaviroq"
 *     -> "Digital Marketing Services in Mangalore"
 */
export function keywordHeading(metaTitle: string | undefined | null, fallbackName: string): string {
  let head = '';
  if (metaTitle) {
    head = metaTitle
      .split(/\s+[|–—]\s+/)[0]
      .replace(/\s+-\s+zaviroq\s*$/i, '')
      .trim();
    if (/^zaviroq$/i.test(head)) head = '';
  }
  if (!head) head = fallbackName.trim();
  if (!/mangalore|mangaluru/i.test(head)) head = `${head} in Mangalore`;
  return head;
}

/** Meta title fallback for service pages missing one in the CMS. */
export function fallbackServiceTitle(name: string): string {
  return `${name} Services in Mangalore | Zaviroq`;
}
