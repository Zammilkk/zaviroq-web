import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { createClient as createSupabaseClient } from '@supabase/supabase-js';

const uploadDir = path.join(process.cwd(), 'public', 'uploads');

function getServiceSupabase() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || '';
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
  if (!url || !key) return null;
  return createSupabaseClient(url, key);
}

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

    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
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

    // Write file to public/uploads
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    fs.writeFileSync(filePath, buffer);

    const publicUrl = `/uploads/${uniqueFileName}`;

    // Optional Supabase Storage mirror
    try {
      const supabase = getServiceSupabase();
      if (supabase) {
        await supabase.storage
          .from('site-assets')
          .upload(`uploads/${uniqueFileName}`, buffer, {
            contentType: file.type,
            upsert: true
          });
      }
    } catch (e) {
      // Local fallback is primary
    }

    return NextResponse.json({
      success: true,
      url: publicUrl,
      fileName: uniqueFileName,
      originalName: file.name,
      size: file.size,
      mimeType: file.type,
      message: 'File successfully uploaded from device!'
    });

  } catch (err: any) {
    console.error('File upload error:', err);
    return NextResponse.json({
      success: false,
      error: err?.message || 'Server error while processing device upload.'
    }, { status: 500 });
  }
}
