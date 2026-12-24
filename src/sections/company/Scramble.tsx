'use client';
import { useEffect, useRef } from 'react';
import { Bracket } from '@/components/Bracket';
import { Lines } from '@/components/Lines';

const clear = '+44 7700 900123', hidden = '+44 •••• •••123';

/** A phone number turns into dots between two brackets, one figure at a time. The rest state is the hidden one. */
export function Scramble() {
  const row = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = row.current; if (!el || document.documentElement.dataset.motion === 'still' || el.getBoundingClientRect().top < innerHeight) return;
    const cells = [...el.children] as HTMLElement[], put = (t: string) => cells.forEach((c, i) => { c.textContent = t[i] === ' ' ? '\u00a0' : t[i]; });
    put(clear); let timer = 0;
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; seen.disconnect(); const t0 = performance.now() + 500;
      timer = window.setInterval(() => {
        const step = (performance.now() - t0) / 90;
        cells.forEach((c, i) => { if (clear[i] === hidden[i]) return; c.textContent = step > i + 5 ? '•' : step > i - 2 ? String(Math.floor(Math.random() * 10)) : clear[i]; });
        if (step > clear.length + 6) window.clearInterval(timer);
      }, 45);
    }, { threshold: 1 });
    seen.observe(el);
    return () => { seen.disconnect(); window.clearInterval(timer); };
  }, []);
  return (
    <section className="scramble">
      <h2 data-reveal="words"><Lines text={'A number we keep\nto ourselves'} /></h2>
      <div className="scramble__box" role="img" aria-label="A phone number with most of its figures hidden"><Bracket /><span ref={row} aria-hidden>{[...hidden].map((c, i) => <i key={i}>{c === ' ' ? '\u00a0' : c}</i>)}</span><Bracket turn={180} /></div>
      <p className="soft" data-reveal="lines">Staff at the counter see a name and a member code. A mobile number stays hidden until the owner, or someone the owner allows, reveals it, and every reveal is recorded.</p>
    </section>
  );
}
