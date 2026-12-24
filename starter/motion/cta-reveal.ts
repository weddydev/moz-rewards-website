import { gsap } from './setup';

/** Closing panel shrinks at the sides and rounds its lower corners while it lifts off the footer,
 *  which waits underneath (position: sticky; bottom: 0). Text inside keeps its size: clip, never scale. */
export function ctaReveal(panel: HTMLElement) {
  return gsap.fromTo(panel,
    { clipPath: 'inset(0px 0px 0px 0px round 0px 0px 0px 0px)' },
    { clipPath: () => `inset(0px ${Math.round(innerWidth * 0.058)}px 0px ${Math.round(innerWidth * 0.058)}px round 0px 0px 40px 40px)`, ease: 'none',
      scrollTrigger: { trigger: panel, start: 'bottom bottom', end: 'bottom 38%', scrub: true, invalidateOnRefresh: true } });
}
