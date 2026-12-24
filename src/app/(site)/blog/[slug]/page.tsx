import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Closing } from '@/components/Closing';
import { JsonLd } from '@/components/JsonLd';
import { day, getArticle, getCards, getRelated } from '@/lib/posts';
import { articleGraph, pageMetadata } from '@/lib/seo';
import { Body } from '@/sections/blog/Body';
import { Cover, PostCard } from '@/sections/blog/PostCard';

type Props = PageProps<'/blog/[slug]'>;
export const revalidate = 60;
export const generateStaticParams = async () => (await getCards(1)).cards.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = await getArticle((await params).slug);
  if (!a) return {};
  const base = pageMetadata({ path: `/blog/${a.slug}`, name: a.title, title: a.seoTitle, description: a.seoDescription, h1: a.title, intro: a.summary, updated: a.updated });
  return { ...base, openGraph: { ...base.openGraph, type: 'article', publishedTime: a.date, modifiedTime: a.updated, ...(a.cover ? { images: [{ url: a.cover.src, alt: a.cover.alt }] } : {}) } };
}

export default async function ArticlePage({ params }: Props) {
  const a = await getArticle((await params).slug);
  if (!a) notFound();
  const more = await getRelated(a);
  return (
    <>
      <div className="read-bar" aria-hidden />
      <main className="article">
        <JsonLd data={articleGraph(a)} />
        <header>
          <nav aria-label="Breadcrumb"><Link href="/">Home</Link><i aria-hidden>/</i><Link href="/blog">Blog</Link>{a.topic && <><i aria-hidden>/</i><Link href={`/blog/category/${a.topic.slug}`}>{a.topic.name}</Link></>}</nav>
          <h1>{a.title}</h1>
          <p className="article__when"><time dateTime={a.date}>{day(a.date)}</time> · {a.minutes} min read</p>
        </header>
        <Cover card={{ ...a, topic: undefined }} eager sizes="(max-width: 899px) 92vw, 1080px" />
        <p className="article__summary">{a.summary}</p>
        <Body body={a.body} />
        {more.length > 0 && <section className="article__more"><h2>More to read</h2><div>{more.map((c) => <PostCard key={c.slug} card={c} level="h3" />)}</div></section>}
      </main>
      <Closing title={'Try it in\nyour own shop'} text="We show you, you decide." />
    </>
  );
}
