'use client';
import { useEffect, useId, useRef, useState } from 'react';
import { calculator } from '@/content/home';
import { Lines } from './Lines';
import { Shape } from './Shape';

type Start = { customers?: number; spend?: number; days?: number; share?: number };

/** The visitor's own arithmetic: customers × days × share × spend. It never claims a result. */
export function Calculator({ symbol = '£', start = {}, title = calculator.title, range = [1, 100, 1] }: { symbol?: string; start?: Start; title?: string; /** Lowest, highest and step of the average spend */ range?: [number, number, number] }) {
  const [v, set] = useState({ customers: 60, spend: 8, days: 26, share: 5, ...start });
  const id = useId(), shown = useRef<HTMLOutputElement>(null), last = useRef<number | null>(null);
  const total = Math.round(v.customers * v.days * (v.share / 100) * v.spend);
  const money = (n: number) => `${symbol}${Math.round(n).toLocaleString('en-GB')}`;

  // The number counts to its new value in 0.35 s, at most once a frame
  useEffect(() => {
    const from = last.current ?? total, el = shown.current; last.current = total;
    if (!el || from === total) return;
    if (document.documentElement.dataset.motion === 'still') { el.textContent = money(total); return; }
    let frame = 0; const t0 = performance.now();
    const tick = (t: number) => { const p = Math.min(1, (t - t0) / 350), e = 1 - (1 - p) ** 3; el.textContent = money(from + (total - from) * e); if (p < 1) frame = requestAnimationFrame(tick); };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  });

  const sliders = [
    { key: 'customers', name: 'Customers a day', min: 10, max: 500, step: 1, show: String(v.customers) },
    { key: 'spend', name: 'Average spend', min: range[0], max: range[1], step: range[2], show: money(v.spend) },
    { key: 'days', name: 'Days open a month', min: 10, max: 31, step: 1, show: String(v.days) },
    { key: 'share', name: 'Visits that lead to one more', min: 0, max: 30, step: 1, show: `${v.share}%` },
  ] as const;

  return (
    <div className="calc" data-arrive>
      <h2><Lines text={title} /></h2>
      <div className="calc__discs" style={{ rotate: `${Math.min(8, Math.max(-2, Math.log10(Math.max(1, total) / 624) * 6)).toFixed(2)}deg` }}><Shape name="disc-spiral" sizes="(max-width: 899px) 63vw, 640px" /></div>
      <div className="glass calc__card">
        <p className="calc__label">{calculator.label}</p>
        <output ref={shown} className="calc__total" htmlFor={sliders.map((s) => id + s.key).join(' ')}>{money(total)}</output>
        {sliders.map((s) => {
          const at = (v[s.key] - s.min) / (s.max - s.min);
          return (
            <div key={s.key} className="calc__row">
              <label htmlFor={id + s.key}>{s.name}<span>{s.show}</span></label>
              <div className="calc__track" style={{ '--at': at } as React.CSSProperties}>
                <i aria-hidden /><span className="btn btn-ink" aria-hidden>‹ ›</span>
                <input id={id + s.key} type="range" min={s.min} max={s.max} step={s.step} value={v[s.key]} aria-valuetext={s.show} onChange={(e) => set({ ...v, [s.key]: Number(e.target.value) })} />
              </div>
            </div>
          );
        })}
        <p className="calc__note soft">{calculator.note}</p>
      </div>
    </div>
  );
}
