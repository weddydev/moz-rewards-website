import { Lines } from '@/components/Lines';

/** TIMELINE. A gold line is uncovered down the page by the scroll; each station wakes when the line reaches it. */
export function Timeline({ title, text, stations }: { title: string; text?: string; stations: { when?: string; title: string; text: string }[] }) {
  return (
    <section className="timeline" data-timeline>
      <div className="section-head"><h2 data-reveal="words"><Lines text={title} /></h2>{text && <p className="soft" data-reveal="lines">{text}</p>}</div>
      <ol className="timeline__list">
        <li className="timeline__line" aria-hidden role="presentation"><i data-timeline-line /></li>
        {stations.map((s) => <li key={s.title} className="timeline__stop"><i aria-hidden />{s.when && <span>{s.when}</span>}<h3>{s.title}</h3><p>{s.text}</p></li>)}
      </ol>
    </section>
  );
}
