import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';
import { NextRequest, NextResponse } from 'next/server';
import { OLD_TO_NEW } from './data/redirects';
import { ADMIN_COOKIE, isPublicAdminApi, verifySessionToken } from './lib/adminAuth';

const intlMiddleware = createMiddleware(routing);

export default async function proxy(request: NextRequest) {
  // 0. Admin API gate: every /api/admin call needs a valid signed session cookie,
  //    except login/logout/session and the two calls the public contact page makes.
  if (request.nextUrl.pathname.startsWith('/api/admin')) {
    if (isPublicAdminApi(request.method, request.nextUrl.pathname)) {
      return NextResponse.next();
    }
    const ok = await verifySessionToken(request.cookies.get(ADMIN_COOKIE)?.value);
    if (!ok) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.next();
  }

  const host = request.headers.get('host') || '';
  const proto = request.headers.get('x-forwarded-proto');
  const pathname = request.nextUrl.pathname;

  // 1. 301 redirect non-www to www and http to https in production
  if (
    host === 'zaviroq.com' ||
    (proto === 'http' && !host.includes('localhost') && !host.includes('127.0.0.1'))
  ) {
    const newUrl = new URL(request.nextUrl.pathname + request.nextUrl.search, 'https://www.zaviroq.com');
    return NextResponse.redirect(newUrl, 301);
  }

  // 2. Direct single-hop redirect for mapped old paths (with or without /en or /ar prefix)
  const normalizedPath = pathname.replace(/^\/(en|ar)(?=\/|$)/, '') || '/';
  const cleanKey = normalizedPath.endsWith('/') && normalizedPath.length > 1 ? normalizedPath.slice(0, -1) : normalizedPath;

  if (OLD_TO_NEW[cleanKey]) {
    const target = OLD_TO_NEW[cleanKey];
    const newUrl = new URL(target + request.nextUrl.search, request.url);
    return NextResponse.redirect(newUrl, 308);
  }

  // 3. Strip remaining /ar or /en prefix from any URL and 301 redirect to clean path
  if (pathname === '/ar' || pathname.startsWith('/ar/')) {
    const cleanPath = pathname.replace(/^\/ar/, '') || '/';
    const newUrl = new URL(cleanPath + request.nextUrl.search, request.url);
    return NextResponse.redirect(newUrl, 301);
  }
  if (pathname === '/en' || pathname.startsWith('/en/')) {
    const cleanPath = pathname.replace(/^\/en/, '') || '/';
    const newUrl = new URL(cleanPath + request.nextUrl.search, request.url);
    return NextResponse.redirect(newUrl, 301);
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)', '/api/admin/:path*']
};
