import path from 'node:path';
import { convertMarkdownToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical';
import type { Payload } from 'payload';
import { regions } from '../content/nav';
import { included, plans } from '../content/plans';
import { articles, topics } from './first-articles';

type Name = 'regions' | 'plans' | 'categories' | 'posts';

/** Fills an empty CMS: the five regions, the two plans without prices, three subjects and three articles with their photos.
 *  It never changes anything that already exists. */
export async function fill(cms: Payload, publish: boolean) {
  const has = async (collection: Name, field: string, value: string) => (await cms.find({ collection, where: { [field]: { equals: value } }, limit: 1, draft: true })).docs[0];
  for (const [i, r] of regions.entries()) if (!await has('regions', 'code', r.code)) await cms.create({ collection: 'regions', data: { name: r.name, code: r.code, currency: r.currency, order: i + 1 } });
  for (const p of plans) if (!await has('plans', 'name', p.name)) await cms.create({ collection: 'plans', data: { name: p.name, period: p.period, features: included.map((text) => ({ text })) } });
  for (const t of topics) if (!await has('categories', 'name', t.name)) await cms.create({ collection: 'categories', data: t });

  const editorConfig = await editorConfigFactory.default({ config: cms.config });
  for (const [i, a] of articles.entries()) {
    if (await has('posts', 'title', a.title)) continue;
    const category = (await has('categories', 'name', a.topic))!.id as number;
    const cover = await cms.create({ collection: 'media', data: { alt: a.photo.alt, focalX: 50, focalY: a.photo.y }, filePath: path.join(process.cwd(), 'src/scripts/pictures', a.photo.file) });
    await cms.create({ collection: 'posts', draft: !publish, data: {
      title: a.title, summary: a.summary, category, cover: cover.id, shape: a.shape as 'pebble', ground: a.ground as 'honey', body: convertMarkdownToLexical({ editorConfig, markdown: a.body }) as never,
      meta: { title: a.seoTitle, description: a.seoDescription }, _status: publish ? 'published' : 'draft', ...(publish ? { publishedAt: new Date(Date.now() - i * 60_000).toISOString() } : {}),
    } });
  }
}

/** A brand-new server fills itself once. As soon as anything at all is in the CMS, this does nothing. */
export async function fillWhenNew(cms: Payload) {
  const counts = await Promise.all((['regions', 'plans', 'categories', 'posts', 'media', 'users'] as const).map(async (collection) => (await cms.count({ collection })).totalDocs));
  if (counts.some(Boolean)) return;
  await fill(cms, true);
  cms.logger.info('A new CMS: the first articles, regions and plans are in place');
}
