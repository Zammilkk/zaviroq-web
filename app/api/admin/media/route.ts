import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { getServiceSupabase } from '@/lib/supabaseServer';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q')?.toLowerCase() || '';
    const sourceFilter = searchParams.get('source') || 'all'; // all | cloud | local

    const files: Array<{
      id: string;
      name: string;
      url: string;
      size: number;
      created_at: string;
      type: string;
      source: 'cloud' | 'local';
    }> = [];

    // 1. Fetch Cloud files from Supabase Storage
    try {
      const supabase = getServiceSupabase();
      if (supabase) {
        const { data, error } = await supabase.storage
          .from('site-assets')
          .list('uploads', {
            limit: 200,
            sortBy: { column: 'created_at', order: 'desc' }
          });

        if (!error && Array.isArray(data)) {
          for (const item of data) {
            if (!item.name || item.name === '.emptyFolderPlaceholder') continue;
            const { data: publicData } = supabase.storage
              .from('site-assets')
              .getPublicUrl(`uploads/${item.name}`);

            const ext = path.extname(item.name).toLowerCase();
            const mime = ext === '.png' ? 'image/png' : ext === '.jpg' || ext === '.jpeg' ? 'image/jpeg' : ext === '.webp' ? 'image/webp' : ext === '.svg' ? 'image/svg+xml' : 'image';

            files.push({
              id: item.id || `cloud-${item.name}`,
              name: item.name,
              url: publicData?.publicUrl || '',
              size: item.metadata?.size || 0,
              created_at: item.created_at || new Date().toISOString(),
              type: mime,
              source: 'cloud'
            });
          }
        }
      }
    } catch (err) {
      console.warn('Failed listing from Supabase storage:', err);
    }

    // 2. Fetch Local files from public/uploads/
    try {
      const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
      if (fs.existsSync(uploadsDir)) {
        const localUploads = fs.readdirSync(uploadsDir);
        for (const filename of localUploads) {
          if (!filename.match(/\.(png|jpe?g|webp|svg|gif|avif|ico)$/i)) continue;
          const stat = fs.statSync(path.join(uploadsDir, filename));
          const ext = path.extname(filename).toLowerCase();
          const mime = ext === '.png' ? 'image/png' : ext === '.jpg' || ext === '.jpeg' ? 'image/jpeg' : ext === '.webp' ? 'image/webp' : ext === '.svg' ? 'image/svg+xml' : 'image';

          // Avoid duplicating if already in cloud with same name
          if (!files.some(f => f.name === filename)) {
            files.push({
              id: `local-upload-${filename}`,
              name: filename,
              url: `/uploads/${filename}`,
              size: stat.size,
              created_at: stat.birthtime?.toISOString() || new Date().toISOString(),
              type: mime,
              source: 'local'
            });
          }
        }
      }
    } catch (err) {
      console.warn('Failed reading local uploads dir:', err);
    }

    // 3. Fetch Local files from public/assets/images/
    try {
      const imagesDir = path.join(process.cwd(), 'public', 'assets', 'images');
      if (fs.existsSync(imagesDir)) {
        const localImages = fs.readdirSync(imagesDir);
        for (const filename of localImages) {
          if (!filename.match(/\.(png|jpe?g|webp|svg|gif|avif|ico)$/i)) continue;
          const stat = fs.statSync(path.join(imagesDir, filename));
          const ext = path.extname(filename).toLowerCase();
          const mime = ext === '.png' ? 'image/png' : ext === '.jpg' || ext === '.jpeg' ? 'image/jpeg' : ext === '.webp' ? 'image/webp' : ext === '.svg' ? 'image/svg+xml' : 'image';

          files.push({
            id: `local-asset-${filename}`,
            name: filename,
            url: `/assets/images/${filename}`,
            size: stat.size,
            created_at: stat.birthtime?.toISOString() || new Date().toISOString(),
            type: mime,
            source: 'local'
          });
        }
      }
    } catch (err) {
      console.warn('Failed reading assets/images dir:', err);
    }

    // Filter by query and source
    let filtered = files;
    if (query) {
      filtered = filtered.filter(f => f.name.toLowerCase().includes(query));
    }
    if (sourceFilter === 'cloud') {
      filtered = filtered.filter(f => f.source === 'cloud');
    } else if (sourceFilter === 'local') {
      filtered = filtered.filter(f => f.source === 'local');
    }

    // Sort by created_at desc
    filtered.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

    const totalBytes = files.reduce((acc, f) => acc + (f.size || 0), 0);
    const cloudCount = files.filter(f => f.source === 'cloud').length;
    const localCount = files.filter(f => f.source === 'local').length;

    return NextResponse.json({
      success: true,
      files: filtered,
      total: files.length,
      stats: {
        cloudCount,
        localCount,
        totalBytes,
        totalFormatted: (totalBytes / (1024 * 1024)).toFixed(1) + ' MB'
      }
    });
  } catch (err: any) {
    console.error('Media listing error:', err);
    return NextResponse.json({
      success: false,
      error: err?.message || 'Failed to list media files'
    }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    let name = searchParams.get('name');
    let source = searchParams.get('source');

    if (!name) {
      try {
        const body: any = await request.json();
        name = body.name;
        source = body.source;
      } catch (e) {}
    }

    if (!name) {
      return NextResponse.json({ success: false, error: 'File name required' }, { status: 400 });
    }

    if (source === 'cloud') {
      const supabase = getServiceSupabase();
      if (supabase) {
        const { error } = await supabase.storage
          .from('site-assets')
          .remove([`uploads/${name}`]);
        if (error) {
          return NextResponse.json({ success: false, error: error.message }, { status: 500 });
        }
      }
    } else {
      // Local file delete (only allowed in public/uploads for safety)
      const uploadPath = path.join(process.cwd(), 'public', 'uploads', name);
      if (fs.existsSync(uploadPath)) {
        fs.unlinkSync(uploadPath);
      }
    }

    return NextResponse.json({
      success: true,
      message: `File ${name} deleted successfully.`
    });
  } catch (err: any) {
    console.error('Delete media error:', err);
    return NextResponse.json({
      success: false,
      error: err?.message || 'Failed to delete file'
    }, { status: 500 });
  }
}
