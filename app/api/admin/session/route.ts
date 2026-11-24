import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { ADMIN_COOKIE, adminAuthConfigured, verifySessionToken } from '@/lib/adminAuth';

export const dynamic = 'force-dynamic';

export async function GET() {
  const store = await cookies();
  const authenticated = await verifySessionToken(store.get(ADMIN_COOKIE)?.value);
  return NextResponse.json(
    { authenticated, configured: adminAuthConfigured() },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}
