import { gsap, SplitText } from './setup';

/** Big statement: letters go from 25% to 100% as you scroll, and small photos open inside the sentence.
 *  Write each visual line as its own block (span.block.whitespace-nowrap): the photos widen their line, and
 *  without fixed lines the text would re-wrap while the visitor is reading. */
export function scrubStatement(root: HTMLElement) {
  const text = root.querySelector<HTMLElement>('[data-statement]')!;
  const split = SplitText.create(text, { type: 'words,chars', aria: 'auto', ignore: '[data-inline-photo]' });
  const tl = gsap.timeline({ scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: 0.5, invalidateOnRefresh: true } });
  gsap.set(split.chars, { opacity: 0.25 });
  // The middle line fills into gold: each letter takes its own place in the gradient
  root.querySelectorAll('[data-tint]').forEach((line) => { const own = split.chars.filter((c) => line.contains(c)); const mix = gsap.utils.interpolate('#b97f14', '#7a4e06'); own.forEach((c, i) => gsap.set(c, { color: mix(i / own.length) })); });
  tl.to(split.chars, { opacity: 1, duration: 0.25, stagger: 0.02, ease: 'none' }, 0);
  gsap.utils.toArray<HTMLElement>('[data-inline-photo]', root).forEach((p) => {
    const at = Number(p.dataset.at ?? 0.2) * tl.duration();
    tl.fromTo(p, { width: 0, marginInline: 0 }, { width: () => parseFloat(getComputedStyle(text).fontSize) * 2.15, marginInline: 12, duration: 0.35, ease: 'power2.out' }, at);
  });
  return () => { tl.scrollTrigger?.kill(); tl.kill(); split.revert(); };
}
