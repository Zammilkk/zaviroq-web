import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { getServiceSupabase } from '@/lib/supabaseServer';

const uploadDir = path.join(process.cwd(), 'public', 'uploads');

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({
        success: false,
        error: 'No file uploaded. Please select an image from your device.'
      }, { status: 400 });
    }

    // Validate MIME type
    const validMimes = [
      'image/jpeg', 'image/jpg', 'image/png', 'image/webp', 
      'image/svg+xml', 'image/gif', 'image/avif', 'image/x-icon', 'image/vnd.microsoft.icon'
    ];

    if (!validMimes.includes(file.type) && !file.name.match(/\.(jpg|jpeg|png|webp|svg|gif|avif|ico)$/i)) {
      return NextResponse.json({
        success: false,
        error: `Unsupported file type (${file.type}). Please upload a PNG, JPG, WebP, SVG, AVIF, or ICO file.`
      }, { status: 400 });
    }

    // Max file size: 20MB
    const MAX_SIZE = 20 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      return NextResponse.json({
        success: false,
        error: 'File size exceeds maximum 20MB limit.'
      }, { status: 400 });
    }

    // Sanitize filename
    const originalName = file.name || 'image.png';
    const ext = path.extname(originalName).toLowerCase() || '.png';
    const baseName = path.basename(originalName, ext)
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, '-')
      .replace(/-+/g, '-');

    const timestamp = Date.now();
    const uniqueFileName = `${baseName}-${timestamp}${ext}`;
    const filePath = path.join(uploadDir, uniqueFileName);

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // 1. Try local filesystem write (for local dev environments)
    let localSaved = false;
    try {
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }
      fs.writeFileSync(filePath, buffer);
      localSaved = true;
    } catch (fsErr) {
      // In read-only serverless environments like Vercel, EROFS is expected.
      // Supabase Storage handles persistent hosting.
    }

    let publicUrl = `/uploads/${uniqueFileName}`;

    // 2. Upload to Supabase Storage public bucket
    try {
      const supabase = getServiceSupabase();
      if (supabase) {
        const { error: uploadError } = await supabase.storage
          .from('site-assets')
          .upload(`uploads/${uniqueFileName}`, buffer, {
            contentType: file.type,
            upsert: true
          });

        if (!uploadError) {
          const { data: publicData } = supabase.storage
            .from('site-assets')
            .getPublicUrl(`uploads/${uniqueFileName}`);

          if (publicData?.publicUrl) {
            publicUrl = publicData.publicUrl;
          }
        } else {
          console.warn('Supabase upload warning:', uploadError.message);
        }
      }
    } catch (storageErr) {
      console.warn('Supabase storage execution error:', storageErr);
    }

    return NextResponse.json({
      success: true,
      url: publicUrl,
      fileName: uniqueFileName,
      originalName: file.name,
      size: file.size,
      mimeType: file.type,
      storage: publicUrl.startsWith('http') ? 'supabase' : 'local',
      message: 'File successfully uploaded and hosted!'
    });

  } catch (err: any) {
    console.error('File upload error:', err);
    return NextResponse.json({
      success: false,
      error: err?.message || 'Server error while processing device upload.'
    }, { status: 500 });
  }
}
