import { createClient } from '@supabase/supabase-js';

// Public browser/server client. Keys come only from the environment:
// prefer Supabase's new publishable key, fall back to the legacy anon key.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://xsoycjalskziznvzpddh.supabase.co';
const supabasePublicKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabasePublicKey);
