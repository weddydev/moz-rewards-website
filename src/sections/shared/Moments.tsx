import type { ReactNode } from 'react';
import { Lines } from '@/components/Lines';
import { Phone } from '@/components/Phone';

export type Moment = { title: string; text: string; screen: ReactNode };

/** STICKY STORY. The phone stays while the texts pass; its screen melts to the text in the middle of the window. */
export function Moments({ title, text, label, moments, side = 'right', tint = 'honey' }: { title: string; text?: string; label: string; moments: Moment[]; side?: 'left' | 'right'; tint?: 'honey' | 'lilac' | 'mint' | 'blush' }) {
  return (
    <section className={`moments is-${side} is-${tint}`} data-moments>
      <div className="section-head"><h2 data-reveal="words"><Lines text={title} /></h2>{text && <p className="soft" data-reveal="lines">{text}</p>}</div>
      <div className="moments__body">
        <div className="moments__stage"><Phone label={label} width={312} height={650} radius={52} pad={9} className="moments__phone">
          {moments.map((m, i) => <div key={m.title} className="moments__screen" data-on={i === 0 || undefined}>{m.screen}</div>)}
        </Phone></div>
        <ol className="moments__list">
          {moments.map((m, i) => <li key={m.title} data-on={i === 0 || undefined}><span className="moments__n">{String(i + 1).padStart(2, '0')}</span><h3>{m.title}</h3><p>{m.text}</p></li>)}
        </ol>
      </div>
    </section>
  );
}
