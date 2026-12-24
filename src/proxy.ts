import { NextResponse, type NextRequest } from 'next/server';
import { APP_URL, SITE_URL } from './lib/site';

const CMS_HOST = process.env.CMS_HOST ?? 'cms.mozrewards.com';

/** Product addresses from before the move to app.mozrewards.com. Reserved for ever: never build a site page here. */
const PRODUCT = ['s', 't', 'sign-in', 'staff', 'portal', 'wallet', 'me', 'dashboard', 'admin', 'join', 'offers', 'market', 'help', 'delete-account', 'vulnerability-disclosure'];
const CMS = ['admin', 'cms-api'];

/** Cached pages cannot carry a code that changes on each visit, so inline scripts are allowed on the site. It has no sign-in and shows no visitor's words.
 *  The editor on the CMS host needs inline styles, blob pictures and its own scripts, and nothing from anywhere else. */
const dev = process.env.NODE_ENV !== 'production';
const policy = (extra: { script?: string; frame?: string; image?: string } = {}) => [
  "default-src 'self'", `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ''}${extra.script ?? ''}`, "style-src 'self' 'unsafe-inline'", `img-src 'self' data: blob:${extra.image ?? ''}`,
  "font-src 'self' data:", `connect-src 'self'${dev ? ' ws:' : ''}${extra.script ?? ''}`, `media-src 'self'${extra.image ?? ''}`, `frame-src ${extra.frame ?? "'none'"}`, "object-src 'none'", "base-uri 'self'", `form-action 'self' ${APP_URL}`, "frame-ancestors 'none'",
].join('; ');
const TURNSTILE = ' https://challenges.cloudflare.com';
const site = policy({ script: TURNSTILE, frame: TURNSTILE.trim(), image: ' https://res.cloudinary.com' }), editor = policy();

const gone = () => new NextResponse('Not found', { status: 404, headers: { 'X-Robots-Tag': 'noindex' } });

export function proxy(request: NextRequest) {
  const host = (request.headers.get('host') ?? '').split(':')[0].toLowerCase();
  const { pathname, search } = request.nextUrl;
  const first = pathname.split('/')[1];

  if (host === CMS_HOST) {
    if (!CMS.includes(first)) return gone();
    const response = NextResponse.next();
    response.headers.set('X-Robots-Tag', 'noindex');
    response.headers.set('Content-Security-Policy', editor);
    return response;
  }
  // One address for every page
  if (host.startsWith('www.')) return NextResponse.redirect(SITE_URL + pathname + search, 301);
  if (PRODUCT.includes(first)) return NextResponse.redirect(APP_URL + pathname + search, 301);
  // The CMS answers on its own host only. Pictures in published articles are the exception, for reading.
  if (first === 'cms-api' && !(request.method === 'GET' && pathname.startsWith('/cms-api/media/file/'))) return gone();
  const response = NextResponse.next();
  response.headers.set('Content-Security-Policy', site);
  return response;
}

export const config = { matcher: '/((?!_next/|blobs/|film/|.*\\.(?:ico|png|svg|webp|avif|txt|xml)$).*)' };
