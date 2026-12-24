import { androidApp } from '@/content/nav';
import { APP_URL } from '@/lib/site';

/** One address for posters and table tents: Android to the app, iPhone to the three steps, anything else to the web app */
export function GET(request: Request) {
  const agent = request.headers.get('user-agent') ?? '';
  const to = /android/i.test(agent) ? androidApp : /iphone|ipad|ipod/i.test(agent) ? '/get-the-app#iphone' : APP_URL;
  return new Response(null, { status: 302, headers: { Location: to, Vary: 'User-Agent', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } });
}
