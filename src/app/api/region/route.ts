import { regions } from '@/content/nav';

/** The visitor's country as Cloudflare sees it, only when it is one of our five regions. Never cached, never stored. */
export function GET(request: Request) {
  const country = request.headers.get('cf-ipcountry')?.toLowerCase();
  return Response.json({ region: regions.find((r) => r.code === country)?.code ?? null }, { headers: { 'Cache-Control': 'private, no-store' } });
}
