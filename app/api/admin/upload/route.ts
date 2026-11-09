import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { getServiceSupabase } from '@/lib/supabaseServer';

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
    const safeBase = baseName || 'asset';
    const uniqueFileName = `${safeBase}-${timestamp}${ext}`;

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    let publicUrl = '';
    const isServerless = process.env.VERCEL === '1' || process.env.AWS_LAMBDA_FUNCTION_NAME !== undefined || process.env.NODE_ENV === 'production';

    // 1. Upload to Supabase Storage (Primary Cloud Storage for Vercel/Production)
    try {
      const supabase = getServiceSupabase();
      if (supabase) {
        const { error: uploadError } = await supabase.storage
          .from('site-assets')
          .upload(`uploads/${uniqueFileName}`, buffer, {
            contentType: file.type || (ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg'),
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
          console.warn('Supabase storage upload returned error:', uploadError.message);
        }
      }
    } catch (storageErr) {
      console.warn('Supabase storage upload execution error:', storageErr);
    }

    // 2. Only if Supabase was unavailable AND we are in local dev, try writing to local /public/uploads
    if (!publicUrl && !isServerless) {
      try {
        const uploadDir = path.join(process.cwd(), 'public', 'uploads');
        if (!fs.existsSync(uploadDir)) {
          fs.mkdirSync(uploadDir, { recursive: true });
        }
        fs.writeFileSync(path.join(uploadDir, uniqueFileName), buffer);
        publicUrl = `/uploads/${uniqueFileName}`;
      } catch (fsErr) {
        console.warn('Local disk write skipped:', fsErr);
      }
    }

    // 3. Fallback: If cloud storage was unavailable and local disk was unwritable, use safe Base64 Data URI
    if (!publicUrl) {
      const base64 = buffer.toString('base64');
      const mime = file.type || (ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg');
      publicUrl = `data:${mime};base64,${base64}`;
    }

    return NextResponse.json({
      success: true,
      url: publicUrl,
      fileName: uniqueFileName,
      originalName: file.name,
      size: file.size,
      mimeType: file.type,
      storage: publicUrl.startsWith('http') ? 'supabase' : (publicUrl.startsWith('data:') ? 'inline-base64' : 'local'),
      message: 'File successfully uploaded and hosted!'
    });

  } catch (err: any) {
    console.error('File upload fatal error:', err);
    return NextResponse.json({
      success: false,
      error: err?.message || 'Server error while processing device upload.'
    }, { status: 500 });
  }
}
