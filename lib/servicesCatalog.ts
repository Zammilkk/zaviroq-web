import fs from 'fs';
import path from 'path';
import { servicesMasterData as defaultCatalog, ParentCategoryItem, SubServiceItem } from '@/data/servicesMasterData';
import { categoryEnhancedData } from '@/data/categoryEnhancedData';

const catalogFilePath = path.join(process.cwd(), 'data', 'servicesMasterData.json');

function enrichCatalogWithDefaults(catalog: ParentCategoryItem[]): ParentCategoryItem[] {
  return catalog.map(cat => {
    const enhanced = categoryEnhancedData[cat.slug] || categoryEnhancedData['digital-marketing'];
    
    // Ensure 4 Pillars have all content and image defaults
    const pillars = (cat.pillars && cat.pillars.length > 0)
      ? cat.pillars.map((p: any, pIdx: number) => ({
          ...p,
          summary: p.summary || p.desc || '',
          specs: p.specs || p.bullets || [],
          metric: p.metric || '4.2x',
          metricLabel: p.metricLabel || 'Average Client ROAS',
          gainBadge: p.gainBadge || (pIdx === 0 ? '↑ +320% Conversion Gain' : pIdx === 1 ? '↑ +280% Authority Score' : pIdx === 2 ? '↑ +195% Pipeline Velocity' : '100% Attribution Accuracy'),
          image: p.image || '/assets/images/digital-marketing-pillar-3d.png'
        }))
      : (enhanced?.pillars || []).map((p: any, pIdx: number) => ({
          ...p,
          summary: p.summary || '',
          specs: p.specs || [],
          metric: p.metric || '4.2x',
          metricLabel: p.metricLabel || 'Average Client ROAS',
          gainBadge: pIdx === 0 ? '↑ +320% Conversion Gain' : pIdx === 1 ? '↑ +280% Authority Score' : pIdx === 2 ? '↑ +195% Pipeline Velocity' : '100% Attribution Accuracy',
          image: '/assets/images/digital-marketing-pillar-3d.png'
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
  try {
    if (fs.existsSync(catalogFilePath)) {
      const raw = fs.readFileSync(catalogFilePath, 'utf8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return enrichCatalogWithDefaults(parsed);
      }
    }
  } catch (err) {
    console.error('Failed reading servicesMasterData.json:', err);
  }
  return enrichCatalogWithDefaults(defaultCatalog);
}

export function saveLiveServicesCatalog(catalog: ParentCategoryItem[]): boolean {
  try {
    fs.writeFileSync(catalogFilePath, JSON.stringify(catalog, null, 2), 'utf8');
    return true;
  } catch (err) {
    console.error('Failed writing servicesMasterData.json:', err);
    return false;
  }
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

export function updateLiveSubservice(categorySlug: string, subserviceSlug: string, updatedSubservice: Partial<SubServiceItem>): boolean {
  const catalog = getLiveServicesCatalog();
  const catIdx = catalog.findIndex(c => c.slug === categorySlug);
  if (catIdx < 0) return false;

  const subIdx = catalog[catIdx].subservices.findIndex(s => s.slug === subserviceSlug);
  if (subIdx < 0) return false;

  catalog[catIdx].subservices[subIdx] = {
    ...catalog[catIdx].subservices[subIdx],
    ...updatedSubservice
  };

  return saveLiveServicesCatalog(catalog);
}

export function addLiveSubservice(categorySlug: string, newSubservice: SubServiceItem): boolean {
  const catalog = getLiveServicesCatalog();
  const catIdx = catalog.findIndex(c => c.slug === categorySlug);
  if (catIdx < 0) return false;

  // Check if exists
  const existingIdx = catalog[catIdx].subservices.findIndex(s => s.slug === newSubservice.slug);
  if (existingIdx >= 0) {
    catalog[catIdx].subservices[existingIdx] = newSubservice;
  } else {
    catalog[catIdx].subservices.push(newSubservice);
  }

  return saveLiveServicesCatalog(catalog);
}

export function deleteLiveSubservice(categorySlug: string, subserviceSlug: string): boolean {
  const catalog = getLiveServicesCatalog();
  const catIdx = catalog.findIndex(c => c.slug === categorySlug);
  if (catIdx < 0) return false;

  catalog[catIdx].subservices = catalog[catIdx].subservices.filter(s => s.slug !== subserviceSlug);
  return saveLiveServicesCatalog(catalog);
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
