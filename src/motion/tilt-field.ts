import { gsap } from './setup';

/** Floating cards as one scene in real space. The pointer turns the whole group a few degrees and near cards travel
 *  further than far ones, so they pass in front of and behind the phone. Replaces floatField. Full tier only.
 *  Only two numbers change (--px, --py, from -1 to 1); components.css does the rest for every .float card inside. */
export function tiltField(root: HTMLElement) {
  const p = { x: 0, y: 0 };
  const write = () => { root.style.setProperty('--px', p.x.toFixed(4)); root.style.setProperty('--py', p.y.toFixed(4)); };
  const x = gsap.quickTo(p, 'x', { duration: 0.9, ease: 'power3', onUpdate: write });
  const y = gsap.quickTo(p, 'y', { duration: 0.9, ease: 'power3', onUpdate: write });
  const move = (e: PointerEvent) => { x((e.clientX / innerWidth) * 2 - 1); y((e.clientY / innerHeight) * 2 - 1); };
  root.addEventListener('pointermove', move, { passive: true });
  return () => root.removeEventListener('pointermove', move);
}
