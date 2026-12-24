import type { MetadataRoute } from 'next';
import { pages, type Page } from '@/content/pages';
import { getCards, getTopics } from '@/lib/posts';
import { SITE_URL } from '@/lib/site';

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [first, topics] = await Promise.all([getCards(1), getTopics()]);
  const rest = await Promise.all(Array.from({ length: first.pages - 1 }, (_, i) => getCards(i + 2)));
  const cards = [first, ...rest].flatMap((p) => p.cards), used = new Set(cards.map((c) => c.topic?.slug));
  return [
    ...pages.filter((p: Page) => !p.noindex).map((p) => ({ url: SITE_URL + p.path, lastModified: p.updated })),
    ...topics.filter((t) => used.has(t.slug)).map((t) => ({ url: `${SITE_URL}/blog/category/${t.slug}`, lastModified: cards.find((c) => c.topic?.slug === t.slug)?.updated })),
    ...cards.map((c) => ({ url: `${SITE_URL}/blog/${c.slug}`, lastModified: c.updated })),
  ];
}
