import { withSiteRevalidation } from '@/lib/revalidateSite';
import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { 
  getLiveServicesCatalogAsync, 
  updateLiveCategoryAsync, 
  updateLiveSubserviceAsync, 
  addLiveSubserviceAsync, 
  deleteLiveSubserviceAsync,
  addLiveCategoryAsync
} from '@/lib/servicesCatalog';
import { ParentCategoryItem, SubServiceItem } from '@/data/servicesMasterData';

function triggerServicesRevalidation(categorySlug?: string, subserviceSlug?: string) {
  try {
    revalidatePath('/', 'layout');
    revalidatePath('/services');
    revalidatePath('/[locale]/services', 'page');
    revalidatePath('/services/[category]', 'page');
    revalidatePath('/[locale]/services/[category]', 'page');
    revalidatePath('/services/[category]/[subservice]', 'page');
    revalidatePath('/[locale]/services/[category]/[subservice]', 'page');
    revalidatePath('/services/seo/[subservice]', 'page');
    revalidatePath('/[locale]/services/seo/[subservice]', 'page');
    if (categorySlug) {
      revalidatePath(`/services/${categorySlug}`);
      revalidatePath(`/[locale]/services/${categorySlug}`);
    }
    if (categorySlug && subserviceSlug) {
      revalidatePath(`/services/${categorySlug}/${subserviceSlug}`);
      revalidatePath(`/[locale]/services/${categorySlug}/${subserviceSlug}`);
    }
  } catch (e) {
    // Revalidation is non-fatal in local dev
  }
}

// GET all 12 verified master services & their 64 subservices (Zero demo data)
export async function GET() {
  try {
    const catalog = await getLiveServicesCatalogAsync();

    // Map parent categories as master services
    const masterServices = catalog.map(cat => ({
      slug: cat.slug,
      title: cat.title,
      shortTitle: cat.shortTitle,
      categoryGroup: cat.categoryGroup,
      eyebrow: cat.eyebrow,
      tagline: cat.tagline,
      heroSub: cat.heroSub,
      metaTitle: cat.metaTitle,
      metaDesc: cat.metaDesc,
      keywords: Array.isArray(cat.keywords) ? cat.keywords.join(', ') : cat.keywords,
      color: cat.color,
      iconName: cat.iconName,
      image: cat.image,
      aiOverviewImage: cat.aiOverviewImage,
      outcomesImage: cat.outcomesImage,
      faqImage: cat.faqImage,
      ctaImage: cat.ctaImage,
      pillars: cat.pillars,
      stats: cat.stats,
      outcomes: cat.outcomes,
      roadmap: cat.roadmap,
      faqs: cat.faqs,
      subservicesCount: cat.subservices.length
    }));

    // Group subservices by parent category slug
    const subservices: Record<string, SubServiceItem[]> = {};
    catalog.forEach(cat => {
      subservices[cat.slug] = cat.subservices;
    });

    const totalSubservices = catalog.reduce((acc, curr) => acc + curr.subservices.length, 0);

    return NextResponse.json({
      success: true,
      categories: catalog,
      masterServices,
      subservices,
      totalCategories: catalog.length,
      totalSubservices,
      totalServices: catalog.length + totalSubservices
    });
  } catch (err: any) {
    return NextResponse.json({
      success: false,
      error: err?.message || 'Failed to fetch services catalog'
    }, { status: 500 });
  }
}

// POST create or update a master category or subservice
async function handlePOST(request: Request) {
  try {
    const body: any = await request.json();
    const { type, categoryKey, service } = body;

    if (!service || !service.slug) {
      return NextResponse.json({
        success: false,
        error: 'Service slug and required attributes must be provided.'
      }, { status: 400 });
    }

    if (type === 'master') {
      // Updating or creating a master parent service
      const cleanKeywords = typeof service.keywords === 'string'
        ? service.keywords.split(',').map((k: string) => k.trim())
        : (Array.isArray(service.keywords) ? service.keywords : []);

      const payload = {
        ...service,
        shortTitle: service.shortTitle || service.title,
        keywords: cleanKeywords,
      };

      const updated = await updateLiveCategoryAsync(service.slug, payload);

      if (!updated) {
        // Create new category if not existing
        await addLiveCategoryAsync({
          slug: service.slug,
          title: service.title,
          shortTitle: service.shortTitle || service.title,
          categoryGroup: service.categoryGroup || 'web-development',
          metaTitle: service.metaTitle || service.title,
          metaDesc: service.metaDesc || '',
          keywords: cleanKeywords,
          eyebrow: service.eyebrow || 'VERIFIED SERVICE',
          tagline: service.tagline || service.title,
          heroSub: service.heroSub || service.heroDesc || '',
          color: service.color || '#6938ef',
          iconName: service.iconName || 'Layers',
          image: service.image || '',
          stats: service.stats || [],
          outcomes: service.outcomes || [],
          roadmap: service.roadmap || [],
          faqs: service.faqs || [],
          subservices: []
        });
      }

      triggerServicesRevalidation(service.slug);

      return NextResponse.json({
        success: true,
        message: `Master Service "${service.title}" updated successfully.`
      });
    } else {
      // Subservice update or creation
      const targetParentSlug = categoryKey || 'digital-marketing';

      const updated = await updateLiveSubserviceAsync(targetParentSlug, service.slug, {
        ...service,
        shortDesc: service.shortDesc || service.heroDesc || '',
        heroDesc: service.heroDesc || service.shortDesc || '',
        deliverables: service.deliverables || [],
        specs: service.specs || [],
        faqs: service.faqs || []
      });

      if (!updated) {
        // Create new subservice under the parent category
        await addLiveSubserviceAsync(targetParentSlug, {
          slug: service.slug,
          title: service.title,
          shortDesc: service.shortDesc || service.heroDesc || '',
          heroDesc: service.heroDesc || '',
          metaTitle: service.metaTitle || service.title,
          metaDesc: service.metaDesc || '',
          keywords: service.keywords || '',
          deliverables: service.deliverables || ['Strategic Architecture', 'Quality Control & Review', 'Deployment & Verification'],
          specs: service.specs || [],
          faqs: service.faqs || [],
          ...service
        });
      }

      triggerServicesRevalidation(targetParentSlug, service.slug);

      return NextResponse.json({
        success: true,
        message: `Subservice "${service.title}" updated successfully under "${targetParentSlug}".`
      });
    }
  } catch (err: any) {
    console.error('Save service error:', err);
    return NextResponse.json({
      success: false,
      error: err?.message || 'Failed to save service changes'
    }, { status: 500 });
  }
}

// DELETE a subservice or category
async function handleDELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type');
    const categoryKey = searchParams.get('categoryKey') || '';
    const slug = searchParams.get('slug') || '';

    if (!slug) {
      return NextResponse.json({
        success: false,
        error: 'Slug parameter is required.'
      }, { status: 400 });
    }

    if (type === 'subservice' && categoryKey) {
      const deleted = await deleteLiveSubserviceAsync(categoryKey, slug);
      if (deleted) {
        triggerServicesRevalidation(categoryKey, slug);
        return NextResponse.json({
          success: true,
          message: `Subservice "${slug}" removed successfully from "${categoryKey}".`
        });
      }
    }

    return NextResponse.json({
      success: false,
      error: 'Unable to delete requested service.'
    }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({
      success: false,
      error: err?.message || 'Failed to delete service'
    }, { status: 500 });
  }
}

export const POST = withSiteRevalidation(handlePOST);

export const DELETE = withSiteRevalidation(handleDELETE);
