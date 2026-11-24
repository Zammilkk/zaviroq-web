import { revalidatePath } from 'next/cache';

/**
 * Public pages are cached (ISR) for speed. Call this after any admin save
 * so visitors see the change on their next visit instead of waiting for
 * the timed refresh.
 */
export function revalidateSite() {
  try {
    revalidatePath('/', 'layout');
    revalidatePath('/[locale]', 'layout');
  } catch (err) {
    console.warn('Site revalidation failed:', err);
  }
}

type Handler = (req: Request, ctx?: any) => Promise<Response> | Response;

/** Wraps an admin save handler: on a successful response, refresh cached pages. */
export function withSiteRevalidation(handler: Handler): Handler {
  return async (req, ctx) => {
    const res = await handler(req, ctx);
    if (res.ok) revalidateSite();
    return res;
  };
}
