import { revalidateTag } from 'next/cache';
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload';
import { SITE_URL } from '@/lib/site';

/** Makes a change visible on the site: drops our own copies, then asks Cloudflare to drop its copies of the same addresses. */
async function refresh(tag: string, paths: string[]) {
  try { revalidateTag(tag, { expire: 0 }); } catch { /* outside a request, such as a scheduled publish: the pages renew themselves within a minute */ }
  const zone = process.env.CLOUDFLARE_ZONE_ID, token = process.env.CLOUDFLARE_PURGE_TOKEN;
  if (!zone || !token || !paths.length) return;
  const res = await fetch(`https://api.cloudflare.com/client/v4/zones/${zone}/purge_cache`, {
    method: 'POST', signal: AbortSignal.timeout(8000), headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ files: paths.map((p) => SITE_URL + p) }),
  }).catch(() => null);
  if (!res?.ok) console.error(`Cloudflare did not clear ${paths.join(', ')}${res ? ` (${res.status})` : ''}`);
}

type Paths = (doc: Record<string, unknown>) => string[];
export const afterChange = (tag: string, paths: Paths): CollectionAfterChangeHook => async ({ doc, previousDoc }) => {
  // Saving a draft of something nobody can see yet changes nothing on the site
  if ('_status' in doc && doc._status !== 'published' && previousDoc?._status !== 'published') return doc;
  await refresh(tag, paths(doc));
  return doc;
};
export const afterDelete = (tag: string, paths: Paths): CollectionAfterDeleteHook => async ({ doc }) => { await refresh(tag, paths(doc)); return doc; };
