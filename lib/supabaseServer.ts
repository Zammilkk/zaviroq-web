import { createClient } from '@supabase/supabase-js';

/**
 * Server-only Supabase client with the service-role key (bypasses RLS).
 * The key must come from the environment (SUPABASE_SECRET_KEY, or the legacy
 * SUPABASE_SERVICE_ROLE_KEY), never
 * from source code. If it's missing, this returns null and callers fall back
 * to their bundled default content.
 */
export function getServiceSupabase() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    if (process.env.NODE_ENV === 'production') {
      console.warn('getServiceSupabase: SUPABASE_SECRET_KEY / SUPABASE_SERVICE_ROLE_KEY or SUPABASE_URL is not set; using fallback content.');
    }
    return null;
  }
  return createClient(url, key, {
    auth: { persistSession: false }
  });
}
