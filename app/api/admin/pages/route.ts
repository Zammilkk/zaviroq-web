import { withSiteRevalidation } from '@/lib/revalidateSite';
import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import fs from 'fs';
import path from 'path';
import { getServiceSupabase } from '@/lib/supabaseServer';
import { getPagesData, saveLivePagesData } from '@/lib/pagesData';
import { defaultServicesList, defaultServicesSectionHeader } from '@/lib/servicesListingDefaults';

const dbPath = path.join(process.cwd(), 'data', 'pagesData.json');

export async function GET() {
  try {
    let localData: any = getPagesData();

    // Try reading latest from Supabase
    try {
      const supabase = getServiceSupabase();
      if (supabase) {
        const { data, error } = await supabase
          .from('homepage_content')
          .select('data')
          .eq('key', 'site_pages_bundle')
          .maybeSingle();

        if (!error && data && data.data && Object.keys(data.data).length > 0) {
          const cloudData = data.data;
          const merged: any = { ...localData };
          for (const pageKey of Object.keys(cloudData)) {
            if (
              typeof cloudData[pageKey] === 'object' && 
              cloudData[pageKey] !== null && 
              typeof merged[pageKey] === 'object' && 
              merged[pageKey] !== null
            ) {
              merged[pageKey] = {
                ...merged[pageKey],
                ...cloudData[pageKey],
                hero: {
                  ...merged[pageKey]?.hero,
                  ...cloudData[pageKey]?.hero
                }
              };
            } else {
              merged[pageKey] = cloudData[pageKey];
            }
          }
          localData = merged;
        }
      }
    } catch (e) {
      // Graceful fallback to local file
    }

    // Ensure services page defaults are always present
    if (!localData.services) localData.services = {};
    if (!localData.services.servicesList || localData.services.servicesList.length === 0) {
      localData.services.servicesList = defaultServicesList;
    }
    if (!localData.services.sectionHeader) {
      localData.services.sectionHeader = defaultServicesSectionHeader;
    }

    return NextResponse.json({
      success: true,
      data: localData
    });
  } catch (err: any) {
    return NextResponse.json({
      success: false,
      error: err?.message || 'Failed to fetch pages content'
    }, { status: 500 });
  }
}

async function handlePOST(request: Request) {
  try {
    const body: any = await request.json();
    let currentData: any = getPagesData();

    // Try fetching fresh cloud data first
    try {
      const supabase = getServiceSupabase();
      if (supabase) {
        const { data } = await supabase
          .from('homepage_content')
          .select('data')
          .eq('key', 'site_pages_bundle')
          .maybeSingle();
        if (data && data.data) {
          currentData = { ...currentData, ...data.data };
        }
      }
    } catch (e) {}

    const { pageKey, sectionKey, data } = body;

    if (pageKey && sectionKey && data !== undefined) {
      if (!currentData[pageKey]) currentData[pageKey] = {};
      currentData[pageKey][sectionKey] = data;
      await saveLivePagesData(currentData, pageKey, currentData[pageKey]);
    } else if (pageKey && data) {
      currentData[pageKey] = data;
      await saveLivePagesData(currentData, pageKey, data);
    } else if (body.pages) {
      currentData = body.pages;
      await saveLivePagesData(currentData);
    }

    // Revalidate relevant Next.js routes
    try {
      revalidatePath('/', 'layout');
      revalidatePath('/', 'page');
      revalidatePath('/[locale]', 'page');
      revalidatePath('/about');
      revalidatePath('/[locale]/about', 'page');
      revalidatePath('/contact');
      revalidatePath('/[locale]/contact', 'page');
      revalidatePath('/portfolio');
      revalidatePath('/[locale]/portfolio', 'page');
      revalidatePath('/services');
      revalidatePath('/[locale]/services', 'page');
      revalidatePath('/industries');
      revalidatePath('/industries', 'layout');
      revalidatePath('/[locale]/industries', 'page');
      if (pageKey) {
        revalidatePath(`/${pageKey}`);
        revalidatePath(`/${pageKey}`, 'layout');
        revalidatePath(`/[locale]/${pageKey}`, 'page');
      }
    } catch (e) {
      // Revalidation non-fatal
    }

    return NextResponse.json({
      success: true,
      data: currentData,
      message: 'Page content successfully synchronized and published!'
    });
  } catch (err: any) {
    console.error('Save page error:', err);
    return NextResponse.json({
      success: false,
      error: err?.message || 'Failed to save page changes'
    }, { status: 500 });
  }
}

export const POST = withSiteRevalidation(handlePOST);
