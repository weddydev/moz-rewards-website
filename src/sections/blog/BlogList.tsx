import Link from 'next/link';
import { Bracket } from '@/components/Bracket';
import { Button } from '@/components/Button';
import { Closing } from '@/components/Closing';
import { JsonLd } from '@/components/JsonLd';
import { Shape } from '@/components/Shape';
import type { Page } from '@/content/pages';
import type { Card, Topic } from '@/lib/posts';
import { pageGraph } from '@/lib/seo';
import { PostCard } from './PostCard';

/** /blog, its further pages and every category share this. Newest large with a bracket, two beside it, then two columns. */
export function BlogList({ page, topics, active, cards, number, pages, base }: { page: Page; topics: Topic[]; active?: string; cards: Card[]; number: number; pages: number; base: string }) {
  const [lead, ...others] = cards, at = (n: number) => n === 1 ? base : `${base}?page=${n}`;
  const pills = [{ name: 'All', href: '/blog', on: !active }, ...topics.map((t) => ({ name: t.name, href: `/blog/category/${t.slug}`, on: t.slug === active }))];
  return (
    <>
      <main className="blog">
        <JsonLd data={pageGraph(page)} />
        <header className="blog__head">
          <h1>{page.h1}</h1>
          {topics.length > 0 && <nav aria-label="Subjects"><ul>{pills.map((p) => <li key={p.href}><Link href={p.href} aria-current={p.on ? 'page' : undefined} className={`btn btn-sm btn-${p.on ? 'ink' : 'clear'}`}>{p.name}</Link></li>)}</ul></nav>}
          <p className={active || !cards.length || number > 1 ? 'soft' : 'sr-only'}>{page.intro}</p>
        </header>
        {lead ? (
          <>
            <div className="blog__top"><Bracket className="is-in" /><PostCard card={lead} lead eager />{others.slice(0, 2).map((c) => <PostCard key={c.slug} card={c} eager />)}</div>
            {others.length > 2 && <div className="blog__grid" data-reveal="cards">{others.slice(2).map((c) => <PostCard key={c.slug} card={c} />)}</div>}
          </>
        ) : (
          <div className="blog__none is-honey"><Shape name="balanced-bars" sizes="320px" eager /><div className="glass"><h2>The first articles are on their way</h2><p>Until then, the features and the pages for your trade show how it all works.</p><div><Button href="/features">See the features</Button><Button href="/how-it-works" kind="ink">How it works</Button></div></div></div>
        )}
        {pages > 1 && (
          <nav className="blog__pages" aria-label="Pages">
            {number > 1 && <Link href={at(number - 1)} rel="prev" className="btn btn-sm btn-clear">Newer</Link>}
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => <Link key={n} href={at(n)} aria-label={`Page ${n}`} aria-current={n === number ? 'page' : undefined} className={`btn btn-sm btn-${n === number ? 'ink' : 'clear'}`}>{n}</Link>)}
            {number < pages && <Link href={at(number + 1)} rel="next" className="btn btn-sm btn-clear">Older</Link>}
          </nav>
        )}
      </main>
      <Closing title={'Read enough?\nCome and see it'} text="A short demo, with your own shop in mind." />
    </>
  );
}
