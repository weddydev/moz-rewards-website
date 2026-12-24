import { gsap } from './setup';
import { DUR } from './config';

/** Things marked data-live="0", "1", "2" ... arrive one after another, 0.45 s apart. Plays once, then rests. */
export function live(root: HTMLElement) {
  const items = gsap.utils.toArray<HTMLElement>('[data-live]', root).sort((a, b) => Number(a.dataset.live) - Number(b.dataset.live));
  const tl = gsap.timeline({ paused: true });
  items.forEach((el) => tl.from(el, { opacity: 0, y: 22, scale: 0.96, duration: DUR.word }, Number(el.dataset.live) * DUR.fade));
  const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) { tl.play(); seen.disconnect(); } }, { threshold: 0.6 });
  seen.observe(root);
  return () => seen.disconnect();
}
