import { withSiteRevalidation } from '@/lib/revalidateSite';
import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { getServiceSupabase } from '@/lib/supabaseServer';

const dbPath = path.join(process.cwd(), 'data', 'seo.json');

export async function GET() {
  try {
    let currentData: any = {};
    if (fs.existsSync(dbPath)) {
      try {
        currentData = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
      } catch (e) {}
    }

    try {
      const supabase = getServiceSupabase();
      if (supabase) {
        const { data, error } = await supabase
          .from('homepage_content')
          .select('data')
          .eq('key', 'site_seo_bundle')
          .maybeSingle();

        if (!error && data?.data) {
          currentData = { ...currentData, ...data.data };
        }
      }
    } catch (e) {}

    return NextResponse.json({ success: true, data: currentData });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error?.message || 'Failed to read SEO configuration' }, { status: 500 });
  }
}

async function handlePOST(req: Request) {
  try {
    const body: any = await req.json();
    let currentData: any = {};
    
    if (fs.existsSync(dbPath)) {
      try {
        currentData = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
      } catch (e) {
        currentData = {};
      }
    }

    try {
      const supabase = getServiceSupabase();
      if (supabase) {
        const { data } = await supabase
          .from('homepage_content')
          .select('data')
          .eq('key', 'site_seo_bundle')
          .maybeSingle();
        if (data?.data) {
          currentData = { ...currentData, ...data.data };
        }
      }
    } catch (e) {}

    // Check if this is a per-page update { pagePath: '/industries', data: { ... } }
    if (body.pagePath && body.data) {
      if (!currentData.pages) currentData.pages = {};
      currentData.pages[body.pagePath] = {
        ...(currentData.pages[body.pagePath] || {}),
        ...body.data
      };

      // If page is root '/', also update root fields
      if (body.pagePath === '/') {
        currentData.title = body.data.title || currentData.title;
        currentData.description = body.data.description || currentData.description;
        currentData.keywords = body.data.keywords || currentData.keywords;
        currentData.canonicalUrl = body.data.canonicalUrl || currentData.canonicalUrl;
        currentData.ogImage = body.data.ogImage || currentData.ogImage;
      }
    } else if (body.pages) {
      currentData.pages = body.pages;
    } else {
      currentData = { ...currentData, ...body };
    }

    // Persist to Supabase
    try {
      const supabase = getServiceSupabase();
      if (supabase) {
        await supabase.from('homepage_content').upsert({
          key: 'site_seo_bundle',
          data: currentData,
          updated_at: new Date().toISOString()
        }, { onConflict: 'key' });
      }
    } catch (e) {}

    // Write back to file safely (ignoring EROFS in serverless environments)
    try {
      fs.writeFileSync(dbPath, JSON.stringify(currentData, null, 2));
    } catch (e) {}

    return NextResponse.json({ success: true, status: 'success', data: currentData });
  } catch (error: any) {
    return NextResponse.json({ success: false, status: 'error', message: error?.message || 'Failed to update SEO data' }, { status: 500 });
  }
}

export const POST = withSiteRevalidation(handlePOST);
