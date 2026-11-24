/**
 * Server-side admin authentication.
 *
 * Credentials and the signing secret live ONLY in environment variables:
 *   ADMIN_USERNAME, ADMIN_PASSWORD, ADMIN_SESSION_SECRET (32+ random characters)
 * If any is missing, login is refused (fails closed).
 *
 * A session is an HttpOnly cookie holding "<expiry>.<HMAC-SHA256 signature>".
 * Uses Web Crypto so it works in route handlers and in proxy.ts.
 */

export const ADMIN_COOKIE = 'zv_admin';
export const SESSION_TTL_SECONDS = 60 * 60 * 12; // 12 hours

const enc = new TextEncoder();

function b64url(bytes: ArrayBuffer): string {
  let bin = '';
  const arr = new Uint8Array(bytes);
  for (let i = 0; i < arr.length; i++) bin += String.fromCharCode(arr[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

/** Constant-time string comparison (avoids leaking how many characters matched). */
export function safeEqual(a: string, b: string): boolean {
  const ab = enc.encode(a);
  const bb = enc.encode(b);
  const len = Math.max(ab.length, bb.length);
  let diff = ab.length ^ bb.length;
  for (let i = 0; i < len; i++) diff |= (ab[i] ?? 0) ^ (bb[i] ?? 0);
  return diff === 0;
}

function getSecret(): string | null {
  const s = process.env.ADMIN_SESSION_SECRET;
  return s && s.length >= 32 ? s : null;
}

async function sign(payload: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return b64url(await crypto.subtle.sign('HMAC', key, enc.encode(`zaviroq-admin:${payload}`)));
}

export function adminAuthConfigured(): boolean {
  return !!(process.env.ADMIN_USERNAME && process.env.ADMIN_PASSWORD && getSecret());
}

export function checkCredentials(username: string, password: string): boolean {
  const u = process.env.ADMIN_USERNAME;
  const p = process.env.ADMIN_PASSWORD;
  if (!u || !p || !getSecret()) return false;
  // Evaluate both so timing doesn't reveal which one was wrong
  const userOk = safeEqual(username.trim().toLowerCase(), u.trim().toLowerCase());
  const passOk = safeEqual(password, p);
  return userOk && passOk;
}

export async function createSessionToken(): Promise<string | null> {
  const secret = getSecret();
  if (!secret) return null;
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  return `${exp}.${await sign(String(exp), secret)}`;
}

export async function verifySessionToken(token: string | undefined | null): Promise<boolean> {
  const secret = getSecret();
  if (!secret || !token) return false;
  const [expStr, sig] = token.split('.');
  const exp = Number(expStr);
  if (!expStr || !sig || !Number.isFinite(exp) || exp < Math.floor(Date.now() / 1000)) return false;
  return safeEqual(sig, await sign(expStr, secret));
}

export const sessionCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict' as const,
  path: '/',
  maxAge: SESSION_TTL_SECONDS,
};

/** Admin API calls that must stay public: the contact page reads page content and submits leads. */
export function isPublicAdminApi(method: string, pathname: string): boolean {
  const p = pathname.replace(/\/+$/, '');
  if (p === '/api/admin/login' || p === '/api/admin/logout' || p === '/api/admin/session') return true;
  if (method === 'GET' && p === '/api/admin/pages') return true;
  if (method === 'POST' && p === '/api/admin/leads') return true;
  return false;
}
