import Link from 'next/link';
import { Lines } from '@/components/Lines';
import { Shape } from '@/components/Shape';
import { industries } from '@/content/home';

/** H6. A row of tall cards that drifts with the pointer; on touch it is a normal sideways scroll. */
export function Industries() {
  return (
    <section className="industries" data-scene="industries">
      <div className="section-head"><h2 data-reveal="words"><Lines text={industries.title} /></h2><p className="soft" data-reveal="lines">{industries.text}</p></div>
      <div className="industries__window" data-drift-area>
        <div className="industries__row" data-drift data-reveal="cards">
          {industries.cards.map((c) => (
            <Link key={c.href} href={c.href} className={`trade is-${c.shape.slice(4)}`}>
              <Shape name={c.shape} sizes="340px" className="trade__object" />
              <h3>{c.name}</h3>
              <div className="glass trade__card"><b>{c.line}</b><div><span>{c.more}</span></div></div>
            </Link>
          ))}
          <Link href={industries.last.href} className="trade is-last"><span>{industries.last.name}</span></Link>
        </div>
      </div>
    </section>
  );
}
