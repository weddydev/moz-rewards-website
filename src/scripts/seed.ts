/** Fills an empty CMS: the five regions, the two plans without prices, three subjects and three draft articles.
 *  It never changes anything that already exists.   npm run cms:seed   (add PUBLISH=1 on your own computer only) */
import config from '@payload-config';
import { convertMarkdownToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical';
import { getPayload } from 'payload';
import { regions } from '../content/nav';
import { included, plans } from '../content/plans';
import { articles, topics } from './first-articles';

const cms = await getPayload({ config });
const has = async (collection: 'regions' | 'plans' | 'categories' | 'posts', field: string, value: string) => (await cms.find({ collection, where: { [field]: { equals: value } }, limit: 1, draft: true })).docs[0];

for (const [i, r] of regions.entries()) if (!await has('regions', 'code', r.code)) await cms.create({ collection: 'regions', data: { name: r.name, code: r.code, currency: r.currency, order: i + 1 } });
for (const p of plans) if (!await has('plans', 'name', p.name)) await cms.create({ collection: 'plans', data: { name: p.name, period: p.period, features: included.map((text) => ({ text })) } });
for (const t of topics) if (!await has('categories', 'name', t.name)) await cms.create({ collection: 'categories', data: t });

const editorConfig = await editorConfigFactory.default({ config: cms.config });
const publish = process.env.PUBLISH === '1';
for (const [i, a] of articles.entries()) {
  if (await has('posts', 'title', a.title)) continue;
  const category = (await has('categories', 'name', a.topic))!.id as number;
  await cms.create({ collection: 'posts', draft: !publish, data: {
    title: a.title, summary: a.summary, category, shape: a.shape as 'pebble', ground: a.ground as 'honey', body: convertMarkdownToLexical({ editorConfig, markdown: a.body }) as never,
    meta: { title: a.seoTitle, description: a.seoDescription }, _status: publish ? 'published' : 'draft', ...(publish ? { publishedAt: new Date(Date.now() - i * 60_000).toISOString() } : {}),
  } });
}
cms.logger.info(`Ready: ${articles.length} articles as ${publish ? 'published' : 'drafts'}`);
process.exit(0);
