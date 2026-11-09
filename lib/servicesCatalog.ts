import fs from 'fs';
import path from 'path';
import { servicesMasterData as defaultCatalog, ParentCategoryItem, SubServiceItem } from '@/data/servicesMasterData';
import { categoryEnhancedData } from '@/data/categoryEnhancedData';
import { getServiceSupabase } from './supabaseServer';

const catalogFilePath = path.join(process.cwd(), 'data', 'servicesMasterData.json');

// Memory cache for serverless environments
let cachedServicesCatalog: ParentCategoryItem[] | null = null;

function enrichCatalogWithDefaults(catalog: ParentCategoryItem[]): ParentCategoryItem[] {
  return catalog.map(cat => {
    const enhanced = categoryEnhancedData[cat.slug] || categoryEnhancedData['digital-marketing'];
    
    // Ensure 4 Pillars have all content and image defaults
    const pillars = (cat.pillars && cat.pillars.length > 0)
      ? cat.pillars.map((p: any, pIdx: number) => {
          const defaultPillar: any = enhanced?.pillars?.[pIdx] || {};
          return {
            ...defaultPillar,
            ...p,
            name: p.name || defaultPillar.name || `Pillar ${pIdx + 1}`,
            summary: p.summary || p.desc || defaultPillar.summary || '',
            specs: (p.specs && p.specs.length > 0) ? p.specs : (defaultPillar.specs || []),
            metric: p.metric || defaultPillar.metric || '4.2x',
            metricLabel: p.metricLabel || defaultPillar.metricLabel || 'Average Client ROAS',
            gainBadge: p.gainBadge || defaultPillar.gainBadge || (pIdx === 0 ? '↑ +320% Conversion Gain' : pIdx === 1 ? '↑ +280% Authority Score' : pIdx === 2 ? '↑ +195% Pipeline Velocity' : '100% Attribution Accuracy'),
            image: p.image || defaultPillar.image || '/assets/images/digital-marketing-pillar-3d.png'
          };
        })
      : (enhanced?.pillars || []).map((p: any, pIdx: number) => ({
          ...p,
          summary: p.summary || '',
          specs: p.specs || [],
          metric: p.metric || '4.2x',
          metricLabel: p.metricLabel || 'Average Client ROAS',
          gainBadge: pIdx === 0 ? '↑ +320% Conversion Gain' : pIdx === 1 ? '↑ +280% Authority Score' : pIdx === 2 ? '↑ +195% Pipeline Velocity' : '100% Attribution Accuracy',
          image: p.image || '/assets/images/digital-marketing-pillar-3d.png'
        }));

    // Ensure Subservices have capability moduleBadge and 3D iconImage
    const subservices = (cat.subservices || []).map((sub: any, sIdx: number) => ({
      ...sub,
      moduleBadge: sub.moduleBadge || `MODULE ${String(sIdx + 1).padStart(2, '0')}`,
      iconImage: sub.iconImage || `/assets/images/module-icon-${(sIdx % 5) + 1}.png`,
    }));

    return {
      ...cat,
      pillars,
      subservices
    };
  });
}

export function getLiveServicesCatalog(): ParentCategoryItem[] {
  if (cachedServicesCatalog && cachedServicesCatalog.length > 0) {
    return cachedServicesCatalog;
  }
  try {
    if (fs.existsSync(catalogFilePath)) {
      const raw = fs.readFileSync(catalogFilePath, 'utf8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        cachedServicesCatalog = enrichCatalogWithDefaults(parsed);
        return cachedServicesCatalog;
      }
    }
  } catch (err) {
    console.error('Failed reading servicesMasterData.json locally:', err);
  }
  cachedServicesCatalog = enrichCatalogWithDefaults(defaultCatalog);
  return cachedServicesCatalog;
}

export async function getLiveServicesCatalogAsync(): Promise<ParentCategoryItem[]> {
  try {
    const supabase = getServiceSupabase();
    if (supabase) {
      const { data, error } = await supabase
        .from('homepage_content')
        .select('data')
        .eq('key', 'services_master_catalog')
        .maybeSingle();

      if (!error && data && Array.isArray(data.data) && data.data.length > 0) {
        cachedServicesCatalog = enrichCatalogWithDefaults(data.data);
        return cachedServicesCatalog;
      }
    }
  } catch (err) {
    // Supabase fallback continues
  }
  return getLiveServicesCatalog();
}

export function saveLiveServicesCatalog(catalog: ParentCategoryItem[]): boolean {
  cachedServicesCatalog = enrichCatalogWithDefaults(catalog);

  // 1. Sync to Supabase in background
  try {
    const supabase = getServiceSupabase();
    if (supabase) {
      Promise.resolve(
        supabase.from('homepage_content').upsert({
          key: 'services_master_catalog',
          data: cachedServicesCatalog,
          updated_at: new Date().toISOString()
        }, { onConflict: 'key' })
      ).catch((err: any) => console.warn('Supabase service catalog sync error:', err));
    }
  } catch (e) {}

  // 2. Write locally if possible (safely ignore EROFS in serverless)
  try {
    fs.writeFileSync(catalogFilePath, JSON.stringify(cachedServicesCatalog, null, 2), 'utf8');
  } catch (err) {
    // Read-only filesystem on Vercel is ignored
  }

  return true;
}

export async function saveLiveServicesCatalogAsync(catalog: ParentCategoryItem[]): Promise<boolean> {
  cachedServicesCatalog = enrichCatalogWithDefaults(catalog);

  // 1. Await Supabase persistence
  try {
    const supabase = getServiceSupabase();
    if (supabase) {
      await supabase.from('homepage_content').upsert({
        key: 'services_master_catalog',
        data: cachedServicesCatalog,
        updated_at: new Date().toISOString()
      }, { onConflict: 'key' });
    }
  } catch (e) {
    console.warn('Supabase service catalog async save warning:', e);
  }

  // 2. Write locally if possible (safely ignore EROFS in serverless)
  try {
    fs.writeFileSync(catalogFilePath, JSON.stringify(cachedServicesCatalog, null, 2), 'utf8');
  } catch (err) {
    // EROFS ignored
  }

  return true;
}

export function getLiveCategory(categorySlug: string): ParentCategoryItem | undefined {
  const catalog = getLiveServicesCatalog();
  return catalog.find(c => c.slug === categorySlug);
}

export function getLiveSubservice(categorySlug: string, subserviceSlug: string): { parent: ParentCategoryItem; subservice: SubServiceItem } | undefined {
  const parent = getLiveCategory(categorySlug);
  if (!parent) return undefined;
  const subservice = parent.subservices.find(s => s.slug === subserviceSlug);
  if (!subservice) return undefined;
  return { parent, subservice };
}

export function updateLiveCategory(categorySlug: string, updatedData: Partial<ParentCategoryItem>): boolean {
  const catalog = getLiveServicesCatalog();
  const idx = catalog.findIndex(c => c.slug === categorySlug);
  if (idx < 0) return false;

  catalog[idx] = {
    ...catalog[idx],
    ...updatedData,
    subservices: updatedData.subservices || catalog[idx].subservices
  };

  return saveLiveServicesCatalog(catalog);
}

export async function updateLiveCategoryAsync(categorySlug: string, updatedData: Partial<ParentCategoryItem>): Promise<boolean> {
  const catalog = await getLiveServicesCatalogAsync();
  const idx = catalog.findIndex(c => c.slug === categorySlug);
  if (idx < 0) return false;

  catalog[idx] = {
    ...catalog[idx],
    ...updatedData,
    subservices: updatedData.subservices || catalog[idx].subservices
  };

  return saveLiveServicesCatalogAsync(catalog);
}

export function updateLiveSubservice(categorySlug: string, subserviceSlug: string, updatedSubservice: Partial<SubServiceItem>): boolean {
  const catalog = getLiveServicesCatalog();
  let catIdx = catalog.findIndex(c => c.slug === categorySlug);
  if (catIdx < 0 || !catalog[catIdx]?.subservices?.some(s => s.slug === subserviceSlug)) {
    const found = catalog.findIndex(c => c.subservices?.some(s => s.slug === subserviceSlug));
    if (found >= 0) catIdx = found;
  }
  if (catIdx < 0) return false;

  const subIdx = catalog[catIdx].subservices.findIndex(s => s.slug === subserviceSlug);
  if (subIdx < 0) return false;

  catalog[catIdx].subservices[subIdx] = {
    ...catalog[catIdx].subservices[subIdx],
    ...updatedSubservice
  };

  return saveLiveServicesCatalog(catalog);
}

export async function updateLiveSubserviceAsync(categorySlug: string, subserviceSlug: string, updatedSubservice: Partial<SubServiceItem>): Promise<boolean> {
  const catalog = await getLiveServicesCatalogAsync();
  let catIdx = catalog.findIndex(c => c.slug === categorySlug);
  if (catIdx < 0 || !catalog[catIdx]?.subservices?.some(s => s.slug === subserviceSlug)) {
    const found = catalog.findIndex(c => c.subservices?.some(s => s.slug === subserviceSlug));
    if (found >= 0) catIdx = found;
  }
  if (catIdx < 0) return false;

  const subIdx = catalog[catIdx].subservices.findIndex(s => s.slug === subserviceSlug);
  if (subIdx < 0) return false;

  catalog[catIdx].subservices[subIdx] = {
    ...catalog[catIdx].subservices[subIdx],
    ...updatedSubservice
  };

  return saveLiveServicesCatalogAsync(catalog);
}

export function addLiveSubservice(categorySlug: string, newSubservice: SubServiceItem): boolean {
  const catalog = getLiveServicesCatalog();
  const catIdx = catalog.findIndex(c => c.slug === categorySlug);
  if (catIdx < 0) return false;

  const existingIdx = catalog[catIdx].subservices.findIndex(s => s.slug === newSubservice.slug);
  if (existingIdx >= 0) {
    catalog[catIdx].subservices[existingIdx] = newSubservice;
  } else {
    catalog[catIdx].subservices.push(newSubservice);
  }

  return saveLiveServicesCatalog(catalog);
}

export async function addLiveSubserviceAsync(categorySlug: string, newSubservice: SubServiceItem): Promise<boolean> {
  const catalog = await getLiveServicesCatalogAsync();
  const catIdx = catalog.findIndex(c => c.slug === categorySlug);
  if (catIdx < 0) return false;

  const existingIdx = catalog[catIdx].subservices.findIndex(s => s.slug === newSubservice.slug);
  if (existingIdx >= 0) {
    catalog[catIdx].subservices[existingIdx] = newSubservice;
  } else {
    catalog[catIdx].subservices.push(newSubservice);
  }

  return saveLiveServicesCatalogAsync(catalog);
}

export function deleteLiveSubservice(categorySlug: string, subserviceSlug: string): boolean {
  const catalog = getLiveServicesCatalog();
  const catIdx = catalog.findIndex(c => c.slug === categorySlug);
  if (catIdx < 0) return false;

  catalog[catIdx].subservices = catalog[catIdx].subservices.filter(s => s.slug !== subserviceSlug);
  return saveLiveServicesCatalog(catalog);
}

export async function deleteLiveSubserviceAsync(categorySlug: string, subserviceSlug: string): Promise<boolean> {
  const catalog = await getLiveServicesCatalogAsync();
  const catIdx = catalog.findIndex(c => c.slug === categorySlug);
  if (catIdx < 0) return false;

  catalog[catIdx].subservices = catalog[catIdx].subservices.filter(s => s.slug !== subserviceSlug);
  return saveLiveServicesCatalogAsync(catalog);
}

export function addLiveCategory(newCategory: ParentCategoryItem): boolean {
  const catalog = getLiveServicesCatalog();
  const existingIdx = catalog.findIndex(c => c.slug === newCategory.slug);
  if (existingIdx >= 0) {
    catalog[existingIdx] = newCategory;
  } else {
    catalog.push(newCategory);
  }
  return saveLiveServicesCatalog(catalog);
}

export async function addLiveCategoryAsync(newCategory: ParentCategoryItem): Promise<boolean> {
  const catalog = await getLiveServicesCatalogAsync();
  const existingIdx = catalog.findIndex(c => c.slug === newCategory.slug);
  if (existingIdx >= 0) {
    catalog[existingIdx] = newCategory;
  } else {
    catalog.push(newCategory);
  }
  return saveLiveServicesCatalogAsync(catalog);
}
