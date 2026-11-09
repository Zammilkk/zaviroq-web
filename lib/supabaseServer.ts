import { createClient } from '@supabase/supabase-js';

const FALLBACK_URL = 'https://xsoycjalskziznvzpddh.supabase.co';
const FALLBACK_SERVICE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inhzb3ljamFsc2t6aXpudnpwZGRoIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc5Mzg1OTE5OCwiZXhwIjoyMTA5NDM1MTk4fQ.52bygSkHWwXRCGvbXT2GaRpm0aZe8oWtNs4e-NJ7JQI';

export function getServiceSupabase() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || FALLBACK_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || FALLBACK_SERVICE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { persistSession: false }
  });
}
