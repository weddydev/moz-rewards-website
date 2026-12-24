import { NextResponse, type NextRequest } from 'next/server';
import { APP_URL } from './lib/site';

const CMS_HOST = process.env.CMS_HOST ?? 'cms.mozrewards.com';

/** Product addresses from before the move to app.mozrewards.com. Reserved for ever: never build a site page here. */
const PRODUCT = ['s', 't', 'sign-in', 'staff', 'portal', 'wallet', 'me', 'dashboard', 'admin', 'join', 'offers', 'market', 'help', 'delete-account', 'vulnerability-disclosure'];
const CMS = ['admin', 'cms-api'];

const gone = () => new NextResponse('Not found', { status: 404, headers: { 'X-Robots-Tag': 'noindex' } });

export function proxy(request: NextRequest) {
  const host = (request.headers.get('host') ?? '').split(':')[0].toLowerCase();
  const { pathname, search } = request.nextUrl;
  const first = pathname.split('/')[1];

  if (host === CMS_HOST) {
    if (!CMS.includes(first)) return gone();
    const response = NextResponse.next();
    response.headers.set('X-Robots-Tag', 'noindex');
    return response;
  }
  if (PRODUCT.includes(first)) return NextResponse.redirect(APP_URL + pathname + search, 301);
  // The CMS answers on its own host only. Pictures in published articles are the exception, for reading.
  if (first === 'cms-api' && !(request.method === 'GET' && pathname.startsWith('/cms-api/media/file/'))) return gone();
  return NextResponse.next();
}

export const config = { matcher: '/((?!_next/|blobs/|film/|.*\\.(?:ico|png|svg|webp|avif|txt|xml)$).*)' };
