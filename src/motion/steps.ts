import { gsap, ScrollTrigger, getLenis } from './setup';
import { DUR, STAGGER, getTier } from './config';

/** Sticky stage with N steps. Scroll picks the step. If the visitor is idle, a 5 s bar fills and the
 *  page glides to the next step; the first wheel, touch or key press switches that off for good. */
export function steps(root: HTMLElement) {
  const stage = root.querySelector<HTMLElement>('[data-stage]')!;
  const track = root.querySelector<HTMLElement>('[data-screen-track]')!; // N phone screens stacked vertically
  const panels = gsap.utils.toArray<HTMLElement>('[data-step]', root);   // heading + text, one per step
  const bars = gsap.utils.toArray<HTMLElement>('[data-bar]', root);
  const n = panels.length;
  let current = -1, ready = false, auto = getTier() === 'full', timer: gsap.core.Tween | null = null;

  const at = (progress: number) => Math.min(n - 1, Math.floor(progress * n));
  const st = ScrollTrigger.create({
    trigger: root, start: 'top top', end: 'bottom bottom',
    // On a page that is already scrolled, GSAP calls these before create() has returned
    onUpdate: (s) => { if (ready) go(at(s.progress)); },
    onToggle: (s) => { if (ready) { if (s.isActive) run(); else timer?.pause(); } },
  });
  const words = (i: number) => panels[i].querySelectorAll('h3 [data-w]');
  const text = (i: number) => panels[i].querySelectorAll('p [data-w]');
  panels.forEach((_, i) => gsap.set([...words(i), ...text(i)], { opacity: 0 }));

  function go(i: number) {
    if (i === current) return;
    const prev = current; current = i; stage.dataset.current = String(i);
    gsap.to(stage, { backgroundColor: panels[i].dataset.color, duration: DUR.color, overwrite: 'auto' });
    gsap.to(track, { yPercent: (-100 / n) * i, duration: DUR.screen, delay: prev < 0 ? 0 : 0.2, overwrite: true });
    panels.forEach((p, k) => { p.toggleAttribute('inert', k !== i); p.dataset.active = String(k === i); });
    if (prev >= 0) {
      gsap.to(words(prev), { opacity: 0, y: 8, duration: 0.3, stagger: 0.06, overwrite: true });
      gsap.to(text(prev), { opacity: 0, duration: 0.3, overwrite: true });
    }
    gsap.fromTo(words(i), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: DUR.word, stagger: STAGGER.word, delay: prev < 0 ? 0 : 0.24, overwrite: true });
    // The text follows line after line, without moving
    gsap.fromTo(text(i), { opacity: 0 }, { opacity: 1, duration: 0.6, stagger: { amount: STAGGER.line * 3 }, delay: 0.4, overwrite: true });
    run();
  }
  function run() {
    timer?.kill(); gsap.set(bars, { scaleX: 0 });
    if (!st.isActive || current < 0) return;
    timer = gsap.to(bars[current], { scaleX: 1, duration: DUR.step, ease: 'none', onComplete: () => {
      if (!auto || current >= n - 1) return;
      getLenis()?.scrollTo(st.start + ((current + 1.15) / n) * (st.end - st.start), { duration: 1 });
    } });
  }
  const stop = () => { auto = false; };
  (['wheel', 'touchstart', 'keydown'] as const).forEach((e) => root.addEventListener(e, stop, { passive: true, once: true }));
  // The first step's words arrive while the stage is still sliding up
  const enter = ScrollTrigger.create({ trigger: root, start: 'top 60%', once: true, onEnter: () => { ready = true; go(at(st.progress)); } });
  return () => { st.kill(); enter.kill(); timer?.kill(); };
}
