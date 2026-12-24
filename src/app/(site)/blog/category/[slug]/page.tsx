import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { Page } from '@/content/pages';
import { getCards, getTopics } from '@/lib/posts';
import { pageMetadata } from '@/lib/seo';
import { BlogList } from '@/sections/blog/BlogList';

type Props = PageProps<'/blog/category/[slug]'>;

async function read({ params, searchParams }: Props) {
  const [{ slug }, query, topics] = await Promise.all([params, searchParams, getTopics()]);
  const topic = topics.find((t) => t.slug === slug), number = Number(query.page ?? 1);
  if (!topic || !Number.isInteger(number) || number < 1) notFound();
  const path = `/blog/category/${slug}`, found = await getCards(number, slug);
  if (number > 1 && !found.cards.length) notFound();
  const tail = number > 1 ? `, Page ${number}` : '';
  const page: Page = { path: number > 1 ? `${path}?page=${number}` : path, name: topic.name, title: `${topic.name}: Articles for Shop Owners${tail} | Moz Rewards`, description: topic.intro, h1: topic.heading, intro: topic.intro, updated: '', noindex: !found.cards.length };
  return { page, topics, slug, number, path, ...found };
}

export async function generateMetadata(props: Props): Promise<Metadata> { return pageMetadata((await read(props)).page); }

export default async function CategoryPage(props: Props) {
  const { page, topics, slug, number, pages, cards, path } = await read(props);
  return <BlogList page={page} topics={topics} active={slug} cards={cards} number={number} pages={pages} base={path} />;
}
