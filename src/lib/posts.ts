import 'server-only';
import { unstable_cache } from 'next/cache';
import type { Where } from 'payload';
import type { ShapeName } from '@/content/shapes';
import type { Category, Media, Post } from '@/payload-types';
import { cms, hasCms } from './cms';
import type { Measured } from './tone';

export type Topic = Pick<Category, 'name' | 'heading' | 'intro'> & { slug: string };
export type Card = { slug: string; title: string; summary: string; date: string; updated: string; minutes: number; topic?: Topic; cover?: { src: string; alt: string; width: number; height: number } & Measured; shape: ShapeName; ground: string };
export type Article = Card & { id: number | string; body: Post['body']; seoTitle: string; seoDescription: string };

export const PER_PAGE = 12;
const now = (): Where => ({ and: [{ _status: { equals: 'published' } }, { publishedAt: { less_than_equal: new Date().toISOString() } }] });
const kept = { tags: ['posts'], revalidate: 60 };

/** Every word in the editor's tree, for the reading time */
function words(node: unknown): number {
  if (!node || typeof node !== 'object') return 0;
  const n = node as { text?: string; root?: unknown; children?: unknown[] };
  return (n.text ? n.text.split(/\s+/).filter(Boolean).length : 0) + (n.root ? words(n.root) : 0) + (n.children?.reduce((sum: number, c) => sum + words(c), 0) ?? 0);
}

function toCard(p: Post): Card {
  const c = p.category as Category | number | undefined, m = p.cover as Media | number | null | undefined;
  return {
    slug: p.slug!, title: p.title, summary: p.summary, date: p.publishedAt ?? p.createdAt, updated: p.updatedAt,
    minutes: Math.max(1, Math.round(words(p.body) / 220)),
    topic: c && typeof c === 'object' ? { name: c.name, slug: c.slug!, heading: c.heading, intro: c.intro } : undefined,
    cover: m && typeof m === 'object' && m.url ? { src: m.url.replace(/^https?:\/\/[^/]+/, ''), alt: m.alt, width: m.width ?? 1600, height: m.height ?? 900, light: m.light, colour: m.colour, focalX: m.focalX, focalY: m.focalY } : undefined,
    shape: (p.shape ?? 'balanced-bars') as ShapeName, ground: p.ground ?? 'honey',
  };
}

export const getTopics = unstable_cache(async (): Promise<Topic[]> => {
  if (!hasCms()) return [];
  const { docs } = await (await cms()).find({ collection: 'categories', sort: 'order', limit: 12 });
  return docs.map((c) => ({ name: c.name, slug: c.slug!, heading: c.heading, intro: c.intro }));
}, ['topics'], kept);

export const getCards = unstable_cache(async (page = 1, topic?: string): Promise<{ cards: Card[]; pages: number }> => {
  if (!hasCms()) return { cards: [], pages: 1 };
  const where: Where = topic ? { and: [now(), { 'category.slug': { equals: topic } }] } : now();
  const found = await (await cms()).find({ collection: 'posts', where, sort: '-publishedAt', limit: PER_PAGE, page, depth: 1 });
  return { cards: found.docs.map(toCard), pages: found.totalPages };
}, ['cards'], kept);

export const getArticle = unstable_cache(async (slug: string): Promise<Article | null> => {
  if (!hasCms()) return null;
  const { docs: [p] } = await (await cms()).find({ collection: 'posts', where: { and: [now(), { slug: { equals: slug } }] }, limit: 1, depth: 2 });
  return p ? { ...toCard(p), id: p.id, body: p.body, seoTitle: p.meta?.title || `${p.title} | Moz Rewards`, seoDescription: p.meta?.description || p.summary } : null;
}, ['article'], kept);

/** Three more to read: the same subject first, then the newest */
export async function getRelated(a: Card) {
  const [same, all] = await Promise.all([a.topic ? getCards(1, a.topic.slug) : null, getCards(1)]);
  return [...new Map([...(same?.cards ?? []), ...all.cards].filter((c) => c.slug !== a.slug).map((c) => [c.slug, c])).values()].slice(0, 3);
}

export const day = (iso: string) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Europe/London' });
