import type { ReactNode } from 'react';
import { Lines } from '@/components/Lines';

/** MARQUEE. One slow row, 40 s a loop, moved by CSS. It waits off screen, under the pointer and with focus inside. */
export function Marquee({ title, text, items }: { title: string; text?: string; items: { name: string; text: string; tag: string; tint: string; art?: ReactNode }[] }) {
  const row = (copy: boolean) => (
    <ul aria-hidden={copy || undefined} className={copy ? 'is-copy' : undefined}>
      {items.map((t) => <li key={t.name} className={`marquee__card is-${t.tint}`}><span className="marquee__tag">{t.tag}</span>{t.art && <div className="marquee__art" aria-hidden>{t.art}</div>}<div><h3>{t.name}</h3><p>{t.text}</p></div></li>)}
    </ul>
  );
  return (
    <section className="marquee" data-marquee>
      <div className="section-head"><h2 data-reveal="words"><Lines text={title} /></h2>{text && <p className="soft" data-reveal="lines">{text}</p>}</div>
      <div className="marquee__window" tabIndex={0} role="group" aria-label={title.replace('\n', ' ')}><div className="marquee__row">{row(false)}{row(true)}</div></div>
    </section>
  );
}
