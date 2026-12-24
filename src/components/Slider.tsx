'use client';
import { useRef, type ReactNode } from 'react';

/** A sideways row that scrolls by touch, wheel or keyboard without any script. The arrows glide it one card on. */
export function Slider({ label, children }: { label: string; children: ReactNode }) {
  const row = useRef<HTMLDivElement>(null), bar = useRef<HTMLElement>(null);
  const busy = useRef<{ kill: () => void } | null>(null);

  const onScroll = () => {
    const r = row.current; if (!r || !bar.current) return;
    const seen = r.clientWidth / r.scrollWidth;
    bar.current.style.transform = `scaleX(${Math.min(1, seen + (1 - seen) * (r.scrollLeft / Math.max(1, r.scrollWidth - r.clientWidth)))})`;
  };
  const step = async (way: 1 | -1) => {
    const r = row.current; if (!r) return;
    const { gsap } = await import('@/motion/setup'); const { DUR, getTier } = await import('@/motion/config');
    const cards = [...r.firstElementChild!.children] as HTMLElement[], pace = cards[1].offsetLeft - cards[0].offsetLeft;
    const to = Math.max(0, Math.min(r.scrollWidth - r.clientWidth, (Math.round(r.scrollLeft / pace) + way) * pace));
    busy.current?.kill();
    if (getTier() === 'still') { r.scrollLeft = to; return; }
    r.style.scrollSnapType = 'none';
    busy.current = gsap.to(r, { scrollLeft: to, duration: DUR.slider, onComplete: () => { r.style.scrollSnapType = ''; } });
  };

  return (
    <div className="slider">
      <div ref={row} className="slider__row" onScroll={onScroll} role="group" aria-label={label} tabIndex={0}>{children}</div>
      <div className="slider__foot">
        <div className="slider__line" aria-hidden><i ref={bar} /></div>
        <button type="button" className="btn btn-clear" aria-label="Previous" onClick={() => step(-1)}>‹</button>
        <button type="button" className="btn btn-ink" aria-label="Next" data-next onClick={() => step(1)}>›</button>
      </div>
    </div>
  );
}
