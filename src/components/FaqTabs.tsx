'use client';
import { useEffect, useId, useRef, useState } from 'react';
import type { Question } from '@/content/faq';
import { Bracket } from './Bracket';

/** Tabs and rows. Every answer is in the HTML from the start; opening only uncovers it. */
export function FaqTabs({ groups }: { groups: { name: string; list: Question[] }[] }) {
  const [tab, setTab] = useState(0), [open, setOpen] = useState<string | null>(null);
  const id = useId(), tabs = useRef<HTMLDivElement>(null), ink = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const place = () => {
      const b = tabs.current?.querySelectorAll<HTMLElement>('[role=tab]')[tab], cover = ink.current;
      if (!b || !cover) return;
      const left = b.offsetLeft - cover.offsetLeft;
      cover.style.clipPath = `inset(0 ${cover.offsetWidth - left - b.offsetWidth}px 0 ${left}px round 99px)`;
    };
    place(); document.fonts.ready.then(place); addEventListener('resize', place);
    return () => removeEventListener('resize', place);
  }, [tab]);
  const onKey = (e: React.KeyboardEvent) => {
    const way = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!way) return;
    const next = (tab + way + groups.length) % groups.length; setTab(next); setOpen(null);
    tabs.current?.querySelectorAll<HTMLElement>('[role=tab]')[next].focus();
  };

  return (
    <div className="faq__side">
      {groups.length > 1 && (
        <div ref={tabs} className="faq__tabs" role="tablist" aria-label="Questions" onKeyDown={onKey}>
          {groups.map((g, i) => <button key={g.name} type="button" role="tab" id={`${id}t${i}`} aria-controls={`${id}p${i}`} aria-selected={i === tab} tabIndex={i === tab ? 0 : -1} onClick={() => { setTab(i); setOpen(null); }}>{g.name}</button>)}
          <div ref={ink} className="faq__ink" aria-hidden>{groups.map((g) => <span key={g.name}>{g.name}</span>)}</div>
        </div>
      )}
      <div className="faq__panels">
        {groups.map((g, i) => (
          <div key={g.name} id={`${id}p${i}`} className="faq__panel" data-on={i === tab || undefined} inert={i !== tab} {...(groups.length > 1 ? { role: 'tabpanel', 'aria-labelledby': `${id}t${i}` } : {})}>
            {g.list.map((x, k) => {
              const key = `${i}-${k}`, on = open === key;
              return (
                <div key={x.q} className="faq__row" data-row={k + 1} data-open={on || undefined} style={{ '--k': k } as React.CSSProperties}>
                  <Bracket color="var(--color-lilac-deep)" className="is-a" /><Bracket color="var(--color-lilac-deep)" className="is-b" turn={180} />
                  <h3><button type="button" aria-expanded={on} aria-controls={`${id}a${key}`} onClick={() => setOpen(on ? null : key)}>{x.q}<i aria-hidden /></button></h3>
                  <div id={`${id}a${key}`} className="faq__answer" inert={!on}><div><p>{x.a}</p></div></div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
