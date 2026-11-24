import { NextResponse } from 'next/server';
import {
  ADMIN_COOKIE,
  adminAuthConfigured,
  checkCredentials,
  createSessionToken,
  sessionCookieOptions,
} from '@/lib/adminAuth';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  if (!adminAuthConfigured()) {
    return NextResponse.json(
      { success: false, error: 'Admin login is not configured on the server (ADMIN_USERNAME, ADMIN_PASSWORD, ADMIN_SESSION_SECRET).' },
      { status: 503 }
    );
  }

  let body: { username?: string; password?: string } = {};
  try {
    body = await request.json();
  } catch {
    // fall through with empty body
  }

  const ok = checkCredentials(String(body.username || ''), String(body.password || ''));
  if (!ok) {
    // Slow down password guessing
    await new Promise((r) => setTimeout(r, 900));
    return NextResponse.json({ success: false, error: 'Invalid username or password.' }, { status: 401 });
  }

  const token = await createSessionToken();
  if (!token) {
    return NextResponse.json({ success: false, error: 'Could not create a session.' }, { status: 500 });
  }

  const res = NextResponse.json({ success: true });
  res.cookies.set(ADMIN_COOKIE, token, sessionCookieOptions);
  return res;
}
