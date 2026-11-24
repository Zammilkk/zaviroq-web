import { createClient } from '@supabase/supabase-js';
import { defaultHomepageData, HomepageFullData } from './homepageDefaults';

// Public, read-only content: use a cookie-less anon client so the homepage
// can be statically cached (reading cookies would force a render per request).
function getPublicSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

export async function getHomepageContent(): Promise<HomepageFullData> {
  try {
    const supabase = getPublicSupabase();
    if (!supabase) return defaultHomepageData;
    const { data, error } = await supabase
      .from('homepage_content')
      .select('key, data');

    if (error || !data || data.length === 0) {
      return defaultHomepageData;
    }

    const contentMap: Record<string, any> = {};
    for (const row of data) {
      contentMap[row.key] = row.data;
    }

    return {
      hero: { ...defaultHomepageData.hero, ...(contentMap['hero'] || {}) },
      clients_section: { ...defaultHomepageData.clients_section, ...(contentMap['clients_section'] || {}) },
      approach: { ...defaultHomepageData.approach, ...(contentMap['approach'] || {}) },
      why_choose: { ...defaultHomepageData.why_choose, ...(contentMap['why_choose'] || {}) },
      services_section: { ...defaultHomepageData.services_section, ...(contentMap['services_section'] || {}) },
      platforms_section: { ...defaultHomepageData.platforms_section, ...(contentMap['platforms_section'] || {}) },
      faqs: { ...defaultHomepageData.faqs, ...(contentMap['faqs'] || {}) },
      seo: { ...defaultHomepageData.seo, ...(contentMap['seo'] || {}) },
      images: { ...defaultHomepageData.images, ...(contentMap['images'] || {}) },
    };
  } catch (err) {
    console.error('getHomepageContent error, using fallback:', err);
    return defaultHomepageData;
  }
}
