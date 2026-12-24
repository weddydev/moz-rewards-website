'use client';
import { useEffect, useRef, type ReactNode } from 'react';

/** The drop on the 404 page leans after the pointer. It rests where it is on touch and with reduced motion. */
export function GoldDrop({ children }: { children: ReactNode }) {
  const el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
    let frame = 0, x = 0, y = 0, tx = 0, ty = 0;
    const tick = () => { x += (tx - x) * 0.07; y += (ty - y) * 0.07; if (el.current) el.current.style.transform = `translate3d(${x}px,${y}px,0) rotate(${x / 40}deg)`; frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.3 ? requestAnimationFrame(tick) : 0; };
    const move = (e: PointerEvent) => { const r = el.current!.parentElement!.getBoundingClientRect(); tx = (e.clientX - r.left - r.width / 2) * 0.8; ty = (e.clientY - r.top - r.height / 2) * 0.8; frame ||= requestAnimationFrame(tick); };
    addEventListener('pointermove', move, { passive: true });
    return () => { removeEventListener('pointermove', move); cancelAnimationFrame(frame); };
  }, []);
  return <div ref={el} className="lost__drop">{children}</div>;
}
