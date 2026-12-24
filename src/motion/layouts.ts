import { ScrollTrigger, gsap } from './setup';

/** Movement for the page layouts of docs/05. Each one starts from finished markup: the "waiting" state exists only
 *  after data-live is set here, so nothing is missing without JavaScript. */
const on = (items: Element[], i: number) => items.forEach((el, k) => el.toggleAttribute('data-on', k === i));
const kids = (root: HTMLElement, q: string) => gsap.utils.toArray<HTMLElement>(q, root);
const wide = () => innerWidth >= 900 && innerWidth > innerHeight;

export function moments(root: HTMLElement) {
  root.dataset.live = '';
  const texts = kids(root, '.moments__list > li'), screens = kids(root, '.moments__screen');
  let now = 0;
  // The last text that has passed the reading line is the current one, however fast the visitor scrolls
  const look = () => {
    const line = innerHeight * (wide() ? 0.55 : 0.8), i = Math.max(0, texts.findLastIndex((t) => t.getBoundingClientRect().top < line));
    if (i !== now) { now = i; on(texts, i); on(screens, i); }
  };
  ScrollTrigger.create({ trigger: root, start: 'top bottom', end: 'bottom top', onUpdate: look, onLeave: look });
}

export function timeline(root: HTMLElement) {
  root.dataset.live = '';
  const line = root.querySelector<HTMLElement>('[data-timeline-line]')!, list = root.querySelector('.timeline__list')!;
  gsap.fromTo(line, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: list, start: 'top 60%', end: 'bottom 60%', scrub: true } });
  kids(root, '.timeline__stop').forEach((s) => ScrollTrigger.create({ trigger: s, start: 'top 60%', onToggle: () => {}, onEnter: () => s.setAttribute('data-on', ''), onLeaveBack: () => s.removeAttribute('data-on') }));
}

/** Pile: 18 px apart, scale .94 a step, 3 degrees turned. The scroll deals the cards to their own places. */
export function glassStack(root: HTMLElement) {
  if (!wide()) return;
  const cards = kids(root, '.stack__cards > li'), mid = (cards.length - 1) / 2;
  const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true } });
  cards.forEach((c, i) => tl.fromTo(c, { x: () => (mid - i) * (cards[1].offsetLeft - cards[0].offsetLeft), y: i * 18, scale: 0.94 ** i, rotate: i % 2 ? -3 * i : 3 * i, zIndex: cards.length - i }, { x: 0, y: 0, scale: 1, rotate: 0, duration: 0.6 }, 0.08 + (cards.length - 1 - i) * 0.1));
  tl.to({}, { duration: 0.2 });
}

export function fill(root: HTMLElement) {
  root.dataset.live = '';
  const levels = kids(root, '.fill__ingot img'), marks = kids(root, '.fill__marks > li'), bar = root.querySelector('[data-fill-bar]');
  const show = (p: number) => { const n = Math.min(4, Math.floor(p * 4.4)); levels.forEach((el, i) => el.toggleAttribute('data-on', i === n)); marks.forEach((el, i) => el.toggleAttribute('data-on', i < n)); };
  gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: () => 'bottom bottom', scrub: true, onUpdate: (s) => show(s.progress) } });
  show(0);
}

export function compare(root: HTMLElement) {
  if (root.getBoundingClientRect().top < innerHeight) return;
  root.dataset.live = '';
  ScrollTrigger.create({ trigger: root.querySelector('table'), start: 'top 70%', once: true, onEnter: () => root.setAttribute('data-lit', '') });
}

export function bigNumber(root: HTMLElement) {
  gsap.fromTo(kids(root, '[data-big-shape]'), { xPercent: -46, rotate: -14 }, { xPercent: 46, rotate: 14, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true } });
}

export function exploded(root: HTMLElement) {
  if (!wide()) return;
  root.dataset.live = '';
  const layers = kids(root, '[data-layer]'), labels = kids(root, '[data-label]');
  gsap.fromTo(layers, { z: 0, opacity: (i) => (i === 0 ? 1 : 0) }, { z: (i) => i * 60, opacity: 1, ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: true, onUpdate: (s) => labels.forEach((l, i) => l.toggleAttribute('data-on', s.progress > 0.3 + i * 0.12)) } });
}

export function marquee(root: HTMLElement) {
  const seen = new IntersectionObserver(([e]) => root.toggleAttribute('data-run', e.isIntersecting)); seen.observe(root);
  return () => seen.disconnect();
}

/** About: bloom, dunes and drop, one after another, tied to the scroll */
export function melt(root: HTMLElement) {
  root.dataset.live = '';
  const shapes = kids(root, '.why-gold__shape');
  ScrollTrigger.create({ trigger: root, start: 'top top', end: 'bottom bottom', onUpdate: (s) => on(shapes, Math.min(shapes.length - 1, Math.floor(s.progress * shapes.length))) });
}

/** Security: the shells turn and close a little as the opening scrolls away */
export function closeShells(el: HTMLElement) {
  gsap.to(el, { scale: 0.93, rotate: 10, ease: 'none', scrollTrigger: { trigger: el.closest('section'), start: 'top top', end: 'bottom top', scrub: true } });
}
