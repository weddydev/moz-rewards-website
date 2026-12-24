'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';

type Row = { title: string; text: string; tint: string };

/** Five rows and one tablet. Opening a row melts the tablet to its screen. Rows move on by themselves every 5 s
 *  until the visitor touches anything. */
export function WhyList({ rows, screens }: { rows: readonly Row[]; screens: ReactNode[] }) {
  const [on, setOn] = useState(0);
  const root = useRef<HTMLDivElement>(null), touched = useRef(false);

  useEffect(() => {
    let seen = false;
    const watch = new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { threshold: 0.5 });
    if (root.current) watch.observe(root.current);
    const timer = setInterval(() => { if (seen && !touched.current && document.documentElement.dataset.motion === 'full') setOn((i) => (i + 1) % rows.length); }, 5000);
    return () => { watch.disconnect(); clearInterval(timer); };
  }, [rows.length]);
  const open = (i: number) => { touched.current = true; setOn(i); };

  return (
    <div ref={root} className="why__body">
      <div className="why__screens" aria-hidden inert>{screens.map((s, i) => <div key={rows[i].title} data-on={i === on || undefined}>{s}</div>)}</div>
      <ul className="why__list">
        {rows.map((r, i) => (
          <li key={r.title} className={`is-${r.tint}`} data-row={i + 1} data-on={i === on || undefined} onPointerEnter={(e) => e.pointerType === 'mouse' && open(i)}>
            <h3><button type="button" aria-expanded={i === on} onClick={() => open(i)} onFocus={() => open(i)}>{r.title}<i aria-hidden /></button></h3>
            <div className="why__text"><div><p>{r.text}</p></div></div>
          </li>
        ))}
      </ul>
    </div>
  );
}
