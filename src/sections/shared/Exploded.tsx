import type { ReactNode } from 'react';
import { Lines } from '@/components/Lines';
import { vars } from '@/lib/u';

export type Layer = { name: string; text: string; art: ReactNode };

/** EXPLODED VIEW. Layers of one device lift apart in space as the page scrolls, each with a line and a label.
 *  On phones it is a stepped list of the same pictures. */
export function Exploded({ title, text, layers, shape = 'tablet' }: { title: string; text?: string; layers: Layer[]; shape?: 'tablet' | 'phone' | 'floor' }) {
  return (
    <section className={`exploded is-${shape}`} data-exploded style={vars({ '--n': layers.length })}>
      <div className="exploded__stage">
        <div className="section-head"><h2 data-reveal="words"><Lines text={title} /></h2>{text && <p className="soft" data-reveal="lines">{text}</p>}</div>
        <ol className="exploded__space">
          {layers.map((l, i) => (
            <li key={l.name} style={vars({ '--i': i })}>
              <div className="exploded__tilt" aria-hidden inert><div className="exploded__layer" data-layer>{l.art}</div></div>
              <div className="exploded__label" data-label><i aria-hidden /><h3>{l.name}</h3><p>{l.text}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
