import { gsap } from './setup';
import { DUR } from './config';

const from = { strokeDashoffset: 1, strokeWidth: 2 }, to = { strokeDashoffset: 0, strokeWidth: 12, duration: DUR.tab };

/** Brackets draw themselves while their stroke thickens, once, as they come on screen */
export function drawBrackets(paths: SVGPathElement[]) {
  paths.forEach((p) => gsap.fromTo(p, from, { ...to, scrollTrigger: { trigger: p.ownerSVGElement, start: 'top 88%', once: true } }));
}
export const drawBracket = (p: SVGPathElement) => gsap.fromTo(p, from, to);
