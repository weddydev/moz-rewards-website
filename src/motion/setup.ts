import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { CustomEase } from 'gsap/CustomEase';
import Lenis from 'lenis';
import { EASE, SCROLL, getTier } from './config';

let lenis: Lenis | null = null;
export const getLenis = () => lenis;

/** Call once, from a client component mounted in the root layout. Returns a cleanup function. */
export function startMotion() {
  gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);
  CustomEase.create(EASE, '.25,.1,.25,1');
  gsap.defaults({ ease: EASE });
  ScrollTrigger.config({ ignoreMobileResize: true });
  const tier = getTier();
  document.documentElement.dataset.motion = tier;
  if (tier === 'still') return () => {};

  // Smooth wheel only. Touch keeps the phone's native scrolling: it is smoother and never blocks INP.
  lenis = new Lenis({ lerp: SCROLL.lerp, smoothWheel: true, syncTouch: false });
  lenis.on('scroll', ScrollTrigger.update);
  const tick = (t: number) => lenis?.raf(t * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  document.fonts.ready.then(() => ScrollTrigger.refresh());
  return () => { gsap.ticker.remove(tick); lenis?.destroy(); lenis = null; };
}
export { gsap, ScrollTrigger, SplitText };
