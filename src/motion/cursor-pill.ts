import { gsap } from './setup';
import { DUR, getTier } from './config';

/** A pill that opens beside the pointer over a card, then trails it. The card itself is the real link,
 *  so touch and keyboard visitors lose nothing. */
export function cursorPill(area: HTMLElement, pill: HTMLElement) {
  if (getTier() !== 'full') return () => {};
  const x = gsap.quickTo(pill, 'x', { duration: 0.35, ease: 'power3' });
  const y = gsap.quickTo(pill, 'y', { duration: 0.35, ease: 'power3' });
  gsap.set(pill, { clipPath: 'inset(0 100% 0 0 round 99px)', autoAlpha: 0 });
  const enter = (e: PointerEvent) => { gsap.set(pill, { x: e.clientX + 14, y: e.clientY + 12 });
    gsap.to(pill, { clipPath: 'inset(0 0% 0 0 round 99px)', autoAlpha: 1, duration: DUR.fade, overwrite: 'auto' }); };
  const move = (e: PointerEvent) => { x(e.clientX + 14); y(e.clientY + 12); };
  const leave = () => gsap.to(pill, { autoAlpha: 0, duration: 0.25, overwrite: 'auto', onComplete: () => gsap.set(pill, { clipPath: 'inset(0 100% 0 0 round 99px)' }) });
  area.addEventListener('pointerenter', enter); area.addEventListener('pointermove', move, { passive: true }); area.addEventListener('pointerleave', leave);
  return () => { area.removeEventListener('pointerenter', enter); area.removeEventListener('pointermove', move); area.removeEventListener('pointerleave', leave); };
}
