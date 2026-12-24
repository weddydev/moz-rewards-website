import Link from 'next/link';
import type { ReactNode } from 'react';
import { Lines } from '@/components/Lines';

export type Tile = { title: string; text: string; art?: ReactNode; /** Columns out of 12, and two rows high when tall */ span: 3 | 4 | 5 | 6 | 7 | 8 | 12; tall?: boolean; tint: 'honey' | 'gold' | 'lilac' | 'mint' | 'blush' | 'pearl'; href?: string };

/** BENTO. Tiles of different sizes, each a small living piece of the product. */
export function Bento({ title, text, tiles }: { title: string; text?: string; tiles: Tile[] }) {
  return (
    <section className="bento">
      <div className="section-head"><h2 data-reveal="words"><Lines text={title} /></h2>{text && <p className="soft" data-reveal="lines">{text}</p>}</div>
      <ul className="bento__grid" data-reveal="cards">
        {tiles.map((t) => {
          const inside = <><div className="bento__art" aria-hidden>{t.art}</div><div className="bento__copy"><h3>{t.title}</h3><p>{t.text}</p></div></>;
          return <li key={t.title} className={`bento__tile is-${t.tint}${t.tall ? ' is-tall' : ''}`} style={{ gridColumn: `span ${t.span}` }}>{t.href ? <Link href={t.href}>{inside}</Link> : inside}</li>;
        })}
      </ul>
    </section>
  );
}
