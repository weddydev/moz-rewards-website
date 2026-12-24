import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPage, type Page } from '@/content/pages';
import { getCards, getTopics } from '@/lib/posts';
import { pageMetadata } from '@/lib/seo';
import { BlogList } from '@/sections/blog/BlogList';

type Props = PageProps<'/blog'>;
const first: Page = getPage('/blog');
const which = async (p: Props['searchParams']) => { const n = Number((await p).page ?? 1); return Number.isInteger(n) && n > 0 && n < 1000 ? n : 0; };
const numbered = (n: number): Page => n > 1 ? { ...first, path: `/blog?page=${n}`, title: `Loyalty Blog for Shop Owners, Page ${n} | Moz Rewards`, description: `Page ${n} of our articles on loyalty, regulars and fair reviews for independent shops, cafés, restaurants, salons and small hotels.`, h1: `${first.h1}, page ${n}` } : first;

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> { return pageMetadata(numbered(await which(searchParams))); }

export default async function BlogPage({ searchParams }: Props) {
  const number = await which(searchParams);
  if (!number) notFound();
  const [{ cards, pages }, topics] = await Promise.all([getCards(number), getTopics()]);
  if (number > 1 && !cards.length) notFound();
  return <BlogList page={numbered(number)} topics={topics} cards={cards} number={number} pages={pages} base="/blog" />;
}
