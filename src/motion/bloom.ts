import { gsap } from './setup';
import { getTier } from './config';

/** Three transparent WebP layers (back, middle, front petals) turned at different speeds.
 *  Reads as real 3D, costs three composited images and no WebGL. The ranges are centred, so a bloom that fills the
 *  window is exactly the approved picture. */
export function bloom(root: HTMLElement) {
  const [back, mid, front] = gsap.utils.toArray<HTMLElement>('[data-bloom]', root);
  const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: root.matches('[data-turn]') ? (root.closest('section') ?? root) : root, start: 'top bottom', end: 'bottom top', scrub: true } });
  tl.fromTo(back, { rotation: -15, scale: 0.93 }, { rotation: 15, scale: 1.07 }, 0)
    .fromTo(mid, { rotation: 10 }, { rotation: -10 }, 0)
    .fromTo(front, { rotation: -7, scale: 1.03 }, { rotation: 7, scale: 0.97 }, 0);
  if (getTier() !== 'full') return () => tl.scrollTrigger?.kill();
  const q = [back, mid, front].map((el, i) => ({ x: gsap.quickTo(el, 'x', { duration: 1.1, ease: 'power3' }), y: gsap.quickTo(el, 'y', { duration: 1.1, ease: 'power3' }), d: 10 + i * 9 }));
  const move = (e: PointerEvent) => q.forEach((p) => { p.x((e.clientX / innerWidth - 0.5) * -p.d * 2); p.y((e.clientY / innerHeight - 0.5) * -p.d * 2); });
  addEventListener('pointermove', move, { passive: true });
  return () => { removeEventListener('pointermove', move); tl.scrollTrigger?.kill(); };
}
