import { gsap } from './setup';

/** A row wider than the window follows the pointer sideways: far left shows the first card, far right the last */
export function drift(area: HTMLElement) {
  const row = area.querySelector<HTMLElement>('[data-drift]')!;
  const x = gsap.quickTo(row, 'x', { duration: 0.9, ease: 'power3' });
  const move = (e: PointerEvent) => {
    const range = Math.max(0, row.offsetWidth + 2 * row.offsetLeft - innerWidth);
    const at = gsap.utils.clamp(0, 1, (e.clientX / innerWidth - 0.2) / 0.6); // the outer fifths rest at the ends
    x(-range * at);
  };
  const focus = (e: FocusEvent) => { const el = e.target as HTMLElement; x(-gsap.utils.clamp(0, Math.max(0, row.offsetWidth + 2 * row.offsetLeft - innerWidth), el.offsetLeft + el.offsetWidth / 2 + row.offsetLeft - innerWidth / 2)); };
  area.addEventListener('pointermove', move, { passive: true }); area.addEventListener('focusin', focus);
  return () => { area.removeEventListener('pointermove', move); area.removeEventListener('focusin', focus); };
}
