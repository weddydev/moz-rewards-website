import { gsap } from './setup';
import { DUR } from './config';

/** The poured-gold name in the footer: letters rise one by one, once */
export function wordmark(root: HTMLElement) {
  const tween = gsap.from(root.children, { yPercent: 60, opacity: 0, duration: DUR.accordion, stagger: 0.05, paused: true });
  const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) { tween.play(); seen.disconnect(); } }, { threshold: 0.35 });
  seen.observe(root);
  return () => seen.disconnect();
}
