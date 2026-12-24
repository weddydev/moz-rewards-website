import Image from 'next/image';
import Link from 'next/link';
import { Shape } from '@/components/Shape';
import { day, type Card } from '@/lib/posts';
import { tone } from '@/lib/tone';

/** A photo when the article has one, otherwise a shape on a coloured ground */
export function Cover({ card, sizes, eager }: { card: Card; sizes: string; eager?: boolean }) {
  return (
    <div className={`post__cover is-${card.ground} ${card.cover ? 'has-photo toned' : ''}`}>
      {card.cover ? <Image src={card.cover.src} alt={card.cover.alt} width={card.cover.width} height={card.cover.height} sizes={sizes} quality={75} preload={eager} style={tone(card.cover)} /> : <Shape name={card.shape} sizes={sizes} eager={eager} />}
      {card.topic && <span className="glass">{card.topic.name}</span>}
    </div>
  );
}

export function PostCard({ card, lead, eager, level: Level = 'h2' }: { card: Card; lead?: boolean; eager?: boolean; level?: 'h2' | 'h3' }) {
  return (
    <article className={`post ${lead ? 'is-lead' : ''}`}>
      <Cover card={card} eager={eager} sizes={lead ? '(max-width: 899px) 92vw, 52vw' : '(max-width: 899px) 92vw, 36vw'} />
      <div className="post__words"><Level><Link href={`/blog/${card.slug}`}>{card.title}</Link></Level><p><time dateTime={card.date}>{day(card.date)}</time> · {card.minutes} min read</p></div>
    </article>
  );
}
