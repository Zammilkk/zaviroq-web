import fs from 'fs';
import path from 'path';
import { getServiceSupabase } from './supabaseServer';
import bundledPagesData from '@/data/pagesData.json';
import { defaultServicesList, defaultServicesSectionHeader } from './servicesListingDefaults';

const dataFilePath = path.join(process.cwd(), 'data', 'pagesData.json');

// In-memory cache for serverless environments
let cachedPagesData: Record<string, any> | null = null;

export function getPagesData(): Record<string, any> {
  if (cachedPagesData && Object.keys(cachedPagesData).length > 0) {
    return cachedPagesData;
  }
  // Bundled at build time so it works on hosts without a filesystem (Cloudflare Workers).
  // Deep-copy so in-memory edits never mutate the imported module.
  cachedPagesData = JSON.parse(JSON.stringify(bundledPagesData));
  return cachedPagesData || {};
}

export function getPageData<T = Record<string, any>>(pageKey: string, fallback?: T): T {
  const all = getPagesData();
  const res = all[pageKey];
  if (res) return res as T;
  return (fallback !== undefined ? fallback : {}) as T;
}

export async function getLivePageData<T = Record<string, any>>(pageKey: string, fallback?: T): Promise<T> {
  try {
    const supabase = getServiceSupabase();
    if (supabase) {
      // 1. Check specific page key first (most granular and recent)
      const { data: pageData, error: pageErr } = await supabase
        .from('homepage_content')
        .select('data')
        .eq('key', `page:${pageKey}`)
        .maybeSingle();

      if (!pageErr && pageData && pageData.data && Object.keys(pageData.data).length > 0) {
        if (!cachedPagesData) cachedPagesData = getPagesData();
        cachedPagesData[pageKey] = {
          ...(cachedPagesData[pageKey] || {}),
          ...pageData.data
        };
        return cachedPagesData[pageKey] as T;
      }

      // 2. Check site_pages_bundle in Supabase
      const { data: bundleData, error: bundleErr } = await supabase
        .from('homepage_content')
        .select('data')
        .eq('key', 'site_pages_bundle')
        .maybeSingle();

      if (!bundleErr && bundleData && bundleData.data) {
        const local = getPagesData();
        const cloudBundle = bundleData.data;
        const merged: any = { ...local, ...cloudBundle };

        if (cloudBundle.services) {
          merged.services = {
            ...(local.services || {}),
            ...cloudBundle.services,
            hero: {
              ...(local.services?.hero || {}),
              ...(cloudBundle.services?.hero || {})
            },
            servicesList: (cloudBundle.services.servicesList && cloudBundle.services.servicesList.length > 0)
              ? cloudBundle.services.servicesList
              : (local.services?.servicesList || defaultServicesList),
            sectionHeader: cloudBundle.services.sectionHeader || local.services?.sectionHeader || defaultServicesSectionHeader
          };
        }

        cachedPagesData = merged;
        if (cachedPagesData && cachedPagesData[pageKey]) {
          return cachedPagesData[pageKey] as T;
        }
      }
    }
  } catch (err) {
    // Supabase fallback continues
  }

  return getPageData<T>(pageKey, fallback);
}

export async function saveLivePagesData(allPages: Record<string, any>, specificKey?: string, specificData?: any): Promise<boolean> {
  cachedPagesData = { ...allPages };

  // 1. Persist to Supabase
  try {
    const supabase = getServiceSupabase();
    if (supabase) {
      await supabase.from('homepage_content').upsert({
        key: 'site_pages_bundle',
        data: allPages,
        updated_at: new Date().toISOString()
      }, { onConflict: 'key' });

      if (specificKey && specificData) {
        await supabase.from('homepage_content').upsert({
          key: `page:${specificKey}`,
          data: specificData,
          updated_at: new Date().toISOString()
        }, { onConflict: 'key' });
      }
    }
  } catch (supabaseErr) {
    console.warn('Supabase save warning in saveLivePagesData:', supabaseErr);
  }

  // 2. Persist locally if filesystem is writable (safely ignore EROFS in serverless)
  try {
    fs.writeFileSync(dataFilePath, JSON.stringify(allPages, null, 2), 'utf8');
  } catch (fsErr) {
    // EROFS on read-only environments like Vercel is completely normal; Supabase is our source of truth.
  }

  return true;
}
