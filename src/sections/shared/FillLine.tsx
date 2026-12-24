import { Ingot } from '@/components/Ingot';
import { Lines } from '@/components/Lines';

/** FILL LINE. The glass ingot fills in four melts tied to the scroll; a reward opens above each mark. */
export function FillLine({ title, text, marks, unit }: { title: string; text?: string; marks: [Mark, Mark, Mark, Mark]; unit: string }) {
  return (
    <section className="fill" data-fill>
      <div className="fill__stage">
        <div className="section-head is-centred"><h2 data-reveal="words"><Lines text={title} /></h2>{text && <p className="soft" data-reveal="lines">{text}</p>}</div>
        <Ingot levels={[0, 25, 50, 75, 100]} sizes="(max-width: 899px) 90vw, 46vw" className="fill__ingot" />
        <ol className="fill__marks">
          {marks.map((m, i) => <li key={m.name} data-on><b>{(i + 1) * 25}%</b><div className="glass"><strong>{m.name}</strong><span>{m.text}</span></div></li>)}
        </ol>
        <div className="fill__bar" aria-hidden><i data-fill-bar /></div><p className="fill__unit soft">{unit}</p>
      </div>
    </section>
  );
}
type Mark = { name: string; text: string };
