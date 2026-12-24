import { gsap, SplitText } from './setup';
import { DUR, STAGGER } from './config';

/** Heading reveal for every section BELOW the hero. Words fade up one after another.
 *  The hero H1 must use the CSS-only version in motion.css instead (LCP). */
export function revealWords(el: HTMLElement) {
  return SplitText.create(el, {
    type: 'words', aria: /^H[1-6]$/.test(el.tagName) ? 'auto' : 'none' /* a label is only allowed on a heading */, autoSplit: true,
    onSplit: (s) => gsap.from(s.words, {
      opacity: 0, y: 22, duration: DUR.word, stagger: STAGGER.word,
      scrollTrigger: { trigger: el, start: 'top 82%', once: true },
    }),
  });
}

/** Paragraph reveal: whole lines fade in, no movement. Starts when the heading is about half done. */
export function revealLines(el: HTMLElement, delay = 0.45) {
  return SplitText.create(el, {
    type: 'lines', aria: 'none' /* whole words stay whole, so the text reads normally */, autoSplit: true,
    onSplit: (s) => gsap.from(s.lines, {
      opacity: 0, duration: 0.6, delay, stagger: STAGGER.line,
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    }),
  });
}

/** Card row: each card fades in while sliding 40px left into place, left to right. */
export function revealCards(cards: HTMLElement[]) {
  return gsap.from(cards, {
    opacity: 0, x: 40, duration: 0.8, stagger: STAGGER.card,
    scrollTrigger: { trigger: cards[0], start: 'top 92%', once: true },
  });
}
