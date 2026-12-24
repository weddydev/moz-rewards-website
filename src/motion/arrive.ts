import { gsap } from './setup';
import { getTier } from './config';

/** The calculator card comes in growing slightly and sharpening. The blur is dropped on the lite tier. */
export function arrive(el: HTMLElement) {
  const blur = getTier() === 'full' ? { filter: 'blur(10px)' } : {};
  gsap.from(el, { scale: 0.93, opacity: 0, ...blur, duration: 0.8, clearProps: 'all', scrollTrigger: { trigger: el, start: 'top 82%', once: true } });
}
