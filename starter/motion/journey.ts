import { gsap } from './setup';
import { JOURNEY } from './config';

/** The signature move. The hero panel slides away while the phone stays with the visitor and lands
 *  in the next section, moving at 24% of scroll speed. The rail is CSS sticky (compositor driven),
 *  GSAP only adds the small difference, so it never jitters on phones. */
export function phoneJourney(root: HTMLElement) {
  const phone = root.querySelector<HTMLElement>('[data-journey-phone]')!;
  const screens = root.querySelector<HTMLElement>('[data-journey-screens]')!;
  const travel = () => (JOURNEY.phoneEnd - JOURNEY.phoneStart) * innerHeight;
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: root, start: 'top top', end: () => '+=' + innerHeight, scrub: true, invalidateOnRefresh: true,
      onUpdate: (st) => { screens.dataset.screen = st.progress > 0.015 ? 'story' : 'splash'; },
    },
  });
  tl.fromTo(phone, { y: 0 }, { y: travel }, 0);
  return tl;
}

/** Floating cards drift with the pointer; each has its own depth (data-depth 0.3 to 1). Full tier only. */
export function floatField(root: HTMLElement, max = 34) {
  const items = gsap.utils.toArray<HTMLElement>('[data-depth]', root).map((el) => ({
    x: gsap.quickTo(el, 'x', { duration: 0.9, ease: 'power3' }),
    y: gsap.quickTo(el, 'y', { duration: 0.9, ease: 'power3' }), d: Number(el.dataset.depth),
  }));
  const move = (e: PointerEvent) => {
    const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
    items.forEach((i) => { i.x(-nx * 2 * max * i.d); i.y(-ny * 2 * max * i.d); });
  };
  root.addEventListener('pointermove', move, { passive: true });
  return () => root.removeEventListener('pointermove', move);
}
