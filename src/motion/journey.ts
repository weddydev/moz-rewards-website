import { gsap } from './setup';

/** The signature move. The hero panel slides away while the phone stays with the visitor and lands
 *  in the next section, moving at 24% of scroll speed. The rail is CSS sticky (compositor driven),
 *  GSAP only adds the small difference, so it never jitters on phones.
 *  Where it lands is read from the layout ([data-land]), so it always matches the approved picture: from 57.8% to
 *  22.7% of the window on desktop. The video lands lower (32.5%); the picture wins. */
export function phoneJourney(root: HTMLElement) {
  const phone = root.querySelector<HTMLElement>('[data-journey-phone]')!;
  const screens = root.querySelector<HTMLElement>('[data-journey-screens]')!;
  const next = root.querySelector<HTMLElement>('.journey__next')!;
  const land = root.querySelector<HTMLElement>('[data-land]')!;
  const travel = () => land.getBoundingClientRect().top - next.getBoundingClientRect().top - phone.offsetTop;
  const small = () => Number(getComputedStyle(phone).getPropertyValue('--shrink')); // the phone is a touch smaller in the hero
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: root, start: 'top top', end: () => '+=' + innerHeight, scrub: true, invalidateOnRefresh: true,
      onUpdate: (st) => { screens.dataset.screen = st.progress > 0.015 ? 'story' : 'splash'; },
    },
  });
  tl.fromTo(phone, { y: 0, scale: small }, { y: travel, scale: 1 }, 0);
  return tl;
}
