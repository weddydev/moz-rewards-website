import Link from 'next/link';
import { Bracket } from '@/components/Bracket';
import { Lines } from '@/components/Lines';
import { day, getCards } from '@/lib/posts';
import { vars } from '@/lib/u';
import { Cover } from '../blog/PostCard';

/** H13. One large article with thick brackets and a smaller one cut off on each side. Dragging moves and resizes them together.
 *  Not shown until there are three articles. With fewer than five the row repeats, so it never runs out while it turns. */
export async function Latest() {
  const cards = (await getCards(1)).cards.slice(0, 7), n = cards.length;
  if (n < 3) return null;
  const row = n < 5 ? [...cards, ...cards] : cards;
  return (
    <section className="latest" data-scene="blog" data-latest>
      <div className="section-head is-centred"><h2 data-reveal="words"><Lines text="New from the blog" /></h2><p className="soft" data-reveal="lines">Ideas you can try this week, in five minutes or less.</p></div>
      <ul className="latest__row" data-pill="Drag">
        {row.map((c, i) => (
          <li key={i} style={vars({ '--d': i <= row.length / 2 ? i : i - row.length })} {...(i < n ? {} : { 'aria-hidden': true, inert: true })}>
            <div className="latest__view"><div className="latest__pic"><Cover card={{ ...c, topic: undefined }} sizes="(max-width: 899px) 78vw, 46vw" /></div>{c.topic && <span className="glass">{c.topic.name}</span>}</div>
            <Bracket /><Bracket turn={180} />
            <div className="latest__words"><h3><Link href={`/blog/${c.slug}`} draggable={false}>{c.title}</Link></h3><p><time dateTime={c.date}>{day(c.date)}</time> · {c.minutes} min read</p></div>
          </li>
        ))}
      </ul>
      <Link href="/blog" className="latest__all"><i className="btn btn-ink" aria-hidden>→</i>All articles</Link>
    </section>
  );
}
