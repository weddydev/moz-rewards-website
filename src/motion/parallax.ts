import { gsap } from './setup';

/** data-speed="0.9" moves at 0.9 times the scroll. Every element is exactly in place when its section fills the window. */
export function parallax(items: HTMLElement[]) {
  items.forEach((el) => {
    const shift = () => (Number(el.dataset.speed) - 1) * innerHeight;
    gsap.fromTo(el, { y: () => shift() }, { y: () => -shift(), ease: 'none',
      scrollTrigger: { trigger: el.closest('section') ?? el, start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true } });
  });
}
