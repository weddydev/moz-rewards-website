import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { pages } from '@/content/pages';
import { getArticle, getTopics } from '@/lib/posts';
import { SITE_NAME } from '@/lib/site';

export const revalidate = 3600;
export const generateStaticParams = () => pages.map((p) => ({ path: (p.path === '/' ? 'home' : p.path.slice(1)).split('/') }));
const asset = (name: string) => readFile(path.join(process.cwd(), 'src/assets', name));

async function heading(parts: string[]) {
  const at = `/${parts.join('/')}`, page = pages.find((p) => p.path === (at === '/home' ? '/' : at));
  if (page) return page.h1;
  if (parts[0] !== 'blog') return null;
  return parts[1] === 'category' ? (await getTopics()).find((t) => t.slug === parts[2])?.heading : (await getArticle(parts[1]))?.title;
}

/** The picture shown when a page is shared: canvas, bloom and that page's heading. Only addresses that exist get one. */
export async function GET(_: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const title = await heading((await params).path);
  if (!title) return new Response('Not found', { status: 404 });
  const [font, ground] = await Promise.all([asset('urbanist-500.ttf'), asset('share.jpg')]);
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', fontFamily: 'Urbanist', color: '#17130c' }}>
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
      <img src={`data:image/jpeg;base64,${ground.toString('base64')}`} width={1200} height={630} style={{ position: 'absolute', left: 0, top: 0 }} />
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 72px', width: 730 }}>
        <div style={{ display: 'flex', alignItems: 'center', fontSize: 34, letterSpacing: '-0.02em' }}><div style={{ width: 40, height: 28, marginRight: 14, borderRadius: 6, background: 'linear-gradient(160deg,#ffe9a8,#d9971a)' }} />{SITE_NAME}</div>
        <div style={{ display: 'flex', fontSize: title.length > 38 ? 70 : 84, lineHeight: 1.06, letterSpacing: '-0.035em' }}>{title}</div>
      </div>
    </div>,
    { width: 1200, height: 630, fonts: [{ name: 'Urbanist', data: font, weight: 500, style: 'normal' }], headers: { 'Cache-Control': 'public, max-age=86400' } },
  );
}
