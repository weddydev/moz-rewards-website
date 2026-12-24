import { DUR } from './config';
import { gsap } from './setup';

/** The blog row. Everything follows one number, the article in the middle; CSS works out sizes and places from each card's distance to it. */
export function latest(root: HTMLElement) {
  const row = root.querySelector<HTMLElement>('.latest__row')!, items = [...row.children] as HTMLElement[], n = items.length;
  const at = { pos: 0 }, wrap = gsap.utils.wrap(-n / 2, n / 2);
  let from = 0, x0 = 0, y0 = 0, last = 0, speed = 0, dragging = false, moved = false, step = 1;
  const show = () => items.forEach((el, i) => el.style.setProperty('--d', wrap(i - at.pos).toFixed(4)));
  const go = (to: number) => gsap.to(at, { pos: to, duration: DUR.slide, ease: 'ease', overwrite: true, onUpdate: show });

  const down = (e: PointerEvent) => { if (e.button) return; gsap.killTweensOf(at); dragging = true; moved = false; from = at.pos; x0 = last = e.clientX; y0 = e.clientY; speed = 0; const w = items[0].offsetWidth; step = w * 1.06; };
  const move = (e: PointerEvent) => {
    if (!dragging) return;
    const dx = e.clientX - x0;
    if (!moved) { if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(e.clientY - y0)) return; moved = true; row.setPointerCapture(e.pointerId); row.dataset.drag = ''; }
    speed = 0.6 * speed + 0.4 * (e.clientX - last); last = e.clientX; at.pos = from - dx / step; show();
  };
  const up = () => { if (!dragging) return; dragging = false; delete row.dataset.drag; if (moved || at.pos % 1) go(Math.round(at.pos - gsap.utils.clamp(-0.6, 0.6, (speed * 5) / step))); };
  const click = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } };
  const focus = (e: FocusEvent) => { const i = items.findIndex((el) => el.contains(e.target as Node)); if (i >= 0 && (e.target as HTMLElement).matches(':focus-visible')) go(at.pos + wrap(i - Math.round(at.pos))); };

  row.addEventListener('pointerdown', down); row.addEventListener('pointermove', move); row.addEventListener('pointerup', up); row.addEventListener('pointercancel', up); row.addEventListener('click', click, true); row.addEventListener('focusin', focus);
  return () => { gsap.killTweensOf(at); row.removeEventListener('pointerdown', down); row.removeEventListener('pointermove', move); row.removeEventListener('pointerup', up); row.removeEventListener('pointercancel', up); row.removeEventListener('click', click, true); row.removeEventListener('focusin', focus); };
}
