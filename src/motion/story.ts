import { gsap, ScrollTrigger } from './setup';
import { DUR, STAGGER } from './config';
import { drawBracket } from './draw';

/** The phone's own story, about 11 s, from docs/03-MOTION-SYSTEM.md. It starts as soon as the phone leaves the hero,
 *  loops while the section is on screen and goes back to the splash when the visitor returns to the top. */
export function story(root: HTMLElement) {
  const screens = root.querySelector<HTMLElement>('[data-journey-screens]')!;
  const layer = (n: string) => screens.querySelector<HTMLElement>(`[data-story="${n}"]`)!;
  const q = gsap.utils.selector(screens);
  const [logo, shop, ask, gold, reward, splash] = ['logo', 'shop', 'ask', 'gold', 'reward', 'splash'].map(layer);
  const dip = root.querySelector('[data-dip]')!, base = root.querySelector('.tap__base')!, glow = root.querySelector('[data-glow]')!, rings = root.querySelectorAll('[data-ring]');
  const bracket = root.querySelector<SVGPathElement>('[data-journey-phone] [data-draw]')!;
  const [half, most] = gsap.utils.toArray<HTMLElement>('.ingot img', gold);
  const unit = () => screens.clientWidth / 238; // one design pixel inside the phone

  const tl = gsap.timeline({ paused: true, repeat: -1, defaults: { duration: DUR.fade } });
  const melt = (a: HTMLElement, b: HTMLElement, at: number) => tl.to(b, { autoAlpha: 1 }, at).set(a, { autoAlpha: 0 }, at + DUR.fade);

  // 0.0 splash: the mark slides over, letters arrive one by one
  tl.set([shop, ask, gold, reward], { autoAlpha: 0 }, 0).set(logo, { autoAlpha: 1 }, 0)
    .fromTo(q('[data-story="logo"] .logo__glyph'), { x: () => 58 * unit(), opacity: 0 }, { x: 0, opacity: 1, duration: DUR.accordion }, 0.32)
    .fromTo(q('[data-letter]'), { opacity: 0 }, { opacity: 1, duration: 0.3, stagger: 0.05 }, 0.36);
  // 1.2 tap: the phone dips to the tap point, the base gives a little, rings spread
  tl.to(dip, { y: () => 14 * unit(), duration: 0.4 }, 1.2).to(base, { y: () => 4 * unit(), duration: 0.4 }, 1.3).to(glow, { opacity: 1, duration: 0.4 }, 1.3)
    .fromTo(rings, { scale: 0.55, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.9, stagger: 0.15 }, 1.4)
    .to(dip, { y: 0, duration: 0.5 }, 1.7).to(base, { y: 0, duration: 0.5 }, 1.7).to(glow, { opacity: 0, duration: 0.5 }, 1.7);
  // 2.2 the shop's page
  tl.set(q('[data-photo]'), { xPercent: (i) => (i ? 120 : -120) }, 1.9).set(q('[data-story="shop"] [data-w]'), { opacity: 0 }, 1.9);
  melt(logo, shop, 1.9);
  tl.fromTo(q('[data-photo]'), { xPercent: (i) => (i ? 120 : -120), rotate: (i) => (i ? 12 : -14) }, { xPercent: 0, rotate: (i) => (i ? 3 : -4), duration: DUR.split, stagger: 0.12 }, 2.2)
    .fromTo(q('[data-story="shop"] [data-w]'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: DUR.word, stagger: STAGGER.word }, 2.6);
  // 4.4 asking for points: the button presses itself, waits, then ticks
  melt(shop, ask, 4.1);
  tl.set(q('[data-spin]'), { opacity: 0 }, 4.1).set(q('[data-tick]'), { opacity: 0, strokeDasharray: 24, strokeDashoffset: 24 }, 4.1).set(q('[data-ask-label]'), { opacity: 1 }, 4.1)
    .to(q('[data-ask]'), { scale: 0.96, duration: 0.15 }, 4.75).to(q('[data-ask]'), { scale: 1, duration: 0.25 }, 4.9)
    .to(q('[data-ask-label]'), { opacity: 0, duration: 0.2 }, 4.85).to(q('[data-spin]'), { opacity: 1, duration: 0.2 }, 4.9)
    .fromTo(q('[data-spin]'), { rotation: 0, svgOrigin: '12 12' }, { rotation: 360, duration: 0.6, ease: 'none' }, 4.9)
    .to(q('[data-spin]'), { opacity: 0, duration: 0.1 }, 5.4).to(q('[data-tick]'), { opacity: 1, strokeDashoffset: 0, duration: 0.3 }, 5.4);
  // 5.8 gold pours in
  melt(ask, gold, 5.7);
  tl.set(most, { opacity: 0 }, 5.6).set(half, { opacity: 1 }, 5.6)
    .to(most, { opacity: 1 }, 6.1).to(half, { opacity: 0 }, 6.2)
    .fromTo(q('[data-level]'), { y: () => 24 * unit(), opacity: 0 }, { y: 0, opacity: 1, duration: DUR.fade }, 6.1).to(q('[data-level]'), { opacity: 0, duration: 0.3 }, 6.55);
  // 8.2 reward unlocked
  tl.set(q('[data-drop]'), { scale: 0 }, 8.1).set(q('[data-card-lift]'), { y: () => 40 * unit(), rotate: -6 }, 8.1);
  melt(gold, reward, 8.1);
  tl.fromTo(q('[data-card-lift]'), { y: () => 40 * unit(), rotate: -6 }, { y: 0, rotate: -3, duration: 0.8 }, 8.3)
    .fromTo(q('[data-drop]'), { scale: 0, x: 0, y: 0 }, { scale: 1, x: (i) => [-74, 80, -58, 66][i] * unit(), y: (i) => [-52, -66, 56, 40][i] * unit(), rotate: (i) => [-30, 24, 16, -20][i], duration: 0.9, stagger: 0.05 }, 8.35);
  // 10.4 back to the splash
  tl.set(q('[data-letter]'), { opacity: 0 }, 10.3).set(q('[data-story="logo"] .logo__glyph'), { opacity: 0 }, 10.3).set(logo, { autoAlpha: 1 }, 10.4).to(reward, { autoAlpha: 0 }, 10.4).to({}, { duration: 0.2 }, 10.8);

  gsap.set([logo, shop, ask, gold, reward], { autoAlpha: 0 });
  gsap.set(bracket, { strokeDashoffset: 1 });
  let drawn = false;
  const start = () => { gsap.to(splash, { autoAlpha: 0, duration: 0.3 }); tl.restart(); };
  const back = () => { tl.pause(); gsap.to(splash, { autoAlpha: 1, duration: 0.3 }); gsap.to(bracket, { strokeDashoffset: 1, duration: 0.3, overwrite: true }); drawn = false; };
  const st = ScrollTrigger.create({
    trigger: root, start: () => `top+=${Math.round(innerHeight * 0.015)} top`, end: 'bottom top',
    onEnter: start, onLeaveBack: back, onLeave: () => tl.pause(), onEnterBack: () => tl.play(),
    onUpdate: () => { if (!drawn && scrollY - root.offsetTop > innerHeight * 0.4) { drawn = true; drawBracket(bracket); } },
  });
  return () => { st.kill(); tl.kill(); };
}
