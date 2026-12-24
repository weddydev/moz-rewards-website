import type { ReactNode } from 'react';
import { Lines } from '@/components/Lines';
import { Shape } from '@/components/Shape';
import type { ShapeName } from '@/content/shapes';
import { vars } from '@/lib/u';

/** GLASS STACK. Cards lie in a pile over a shape and the scroll deals them out. On phones they stick and pile up instead. */
export function GlassStack({ title, text, shape, tint = 'honey', cards }: { title: string; text?: string; shape: ShapeName; tint?: 'honey' | 'lilac' | 'mint' | 'blush'; cards: { title: string; text: string; art: ReactNode }[] }) {
  return (
    <section className={`stack is-${tint}`} data-stack style={vars({ '--n': cards.length })}>
      <div className="stack__stage">
        <Shape name={shape} sizes="(max-width: 899px) 110vw, 60vw" className="stack__shape" />
        <div className="section-head is-centred"><h2 data-reveal="words"><Lines text={title} /></h2>{text && <p className="soft" data-reveal="lines">{text}</p>}</div>
        <ul className="stack__cards">
          {cards.map((c, i) => <li key={c.title} style={vars({ '--i': i })}><div className="glass"><div className="stack__art" aria-hidden>{c.art}</div><h3>{c.title}</h3><p>{c.text}</p></div></li>)}
        </ul>
      </div>
    </section>
  );
}
