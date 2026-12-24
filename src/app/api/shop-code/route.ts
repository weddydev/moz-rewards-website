import { APP_URL } from '@/lib/site';

/** The six boxes on /get-the-app post here, so they work without JavaScript. A good code opens that shop in the app. */
export function GET(request: Request) {
  const code = new URL(request.url).searchParams.getAll('c').join('').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const to = code.length === 6 ? `${APP_URL}/s/${code}` : '/get-the-app?code=short#code';
  return new Response(null, { status: 303, headers: { Location: to, 'Cache-Control': 'no-store' } });
}
