import { Lines } from '@/components/Lines';

/** TABLE. Plain facts in large type. On phones every row becomes a small block with its column names. */
export function Facts({ title, text, head, rows }: { title: string; text?: string; head: string[]; rows: string[][] }) {
  return (
    <section className="facts">
      <div className="section-head"><h2 data-reveal="words"><Lines text={title} /></h2>{text && <p className="soft" data-reveal="lines">{text}</p>}</div>
      <table>
        <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r) => <tr key={r[0]}>{r.map((c, i) => i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i} data-label={head[i]}>{c}</td>)}</tr>)}</tbody>
      </table>
    </section>
  );
}
