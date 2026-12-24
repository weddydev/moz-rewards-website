import { Lines } from '@/components/Lines';

/** COMPARE. Rows light up in turn while the left column steps back. It is a real table. */
export function Compare({ title, text, left, right, rows }: { title: string; text?: string; left: string; right: string; rows: { name: string; left: string; right: string }[] }) {
  return (
    <section className="compare" data-compare>
      <div className="section-head is-centred"><h2 data-reveal="words"><Lines text={title} /></h2>{text && <p className="soft" data-reveal="lines">{text}</p>}</div>
      <table className="compare__table">
        <thead><tr><td /><th scope="col">{left}</th><th scope="col">{right}</th></tr></thead>
        <tbody>{rows.map((r, i) => <tr key={r.name} style={{ '--i': i } as React.CSSProperties}><th scope="row">{r.name}</th><td data-label={left}>{r.left}</td><td data-label={right}>{r.right}</td></tr>)}</tbody>
      </table>
    </section>
  );
}
