import { arrive } from './arrive';
import { bloom } from './bloom';
import { buttonLight } from './button-light';
import { getTier } from './config';
import { ctaReveal } from './cta-reveal';
import { drawBrackets } from './draw';
import { drift } from './drift';
import { filmExpand } from './film-expand';
import { phoneJourney } from './journey';
import { latest } from './latest';
import * as layouts from './layouts';
import { live } from './live';
import { parallax } from './parallax';
import { pills } from './pills';
import { revealCards, revealLines, revealWords } from './reveal';
import { scrubStatement } from './scrub-text';
import { ScrollTrigger, gsap, startMotion } from './setup';
import { steps } from './steps';
import { story } from './story';
import { tiltField } from './tilt-field';
import { wordmark } from './wordmark';

type Stop = void | (() => void);
const all = (q: string) => gsap.utils.toArray<HTMLElement>(q);

/** Finds the scenes on the current page and starts each one. Returns a function that undoes everything. */
export function mountPage() {
  const stopScroll = startMotion();
  if (getTier() === 'still') return stopScroll;
  const stops: Stop[] = [];
  const full = getTier() === 'full';
  const context = gsap.context(() => {
    const scene = (q: string, run: (el: HTMLElement) => Stop) => all(q).forEach((el) => stops.push(run(el)));

    scene('.journey', (el) => { phoneJourney(el); return story(el); });
    scene('[data-turn]', bloom);
    scene('.hero', bloom);
    scene('.film', filmExpand);
    scene('.statement', scrubStatement);
    scene('.steps', steps);
    scene('[data-live-scene]', live);
    scene('[data-latest]', latest);
    scene('[data-melt]', layouts.melt);
    scene('[data-close]', layouts.closeShells);
    scene('[data-moments]', layouts.moments);
    scene('[data-timeline]', layouts.timeline);
    scene('[data-stack]', layouts.glassStack);
    scene('[data-fill]', layouts.fill);
    scene('[data-compare]', layouts.compare);
    scene('[data-big]', layouts.bigNumber);
    scene('[data-exploded]', layouts.exploded);
    scene('[data-marquee]', layouts.marquee);
    scene('.closing', (el) => { ctaReveal(el); });
    if (full) { scene('[data-tilt]', tiltField); scene('[data-drift-area]', drift); stops.push(pills(all('[data-pill]'))); stops.push(buttonLight()); }
    parallax(all('[data-speed]'));
    drawBrackets(all('[data-draw]').filter((el) => !el.closest('[data-journey-phone], .faq__row, .latest')) as unknown as SVGPathElement[]);
    scene('[data-wordmark]', wordmark);

    // Nothing already on screen is ever hidden, so only elements further down get an entrance
    const below = (el: HTMLElement) => el.getBoundingClientRect().top > innerHeight;
    all('[data-reveal="words"]').filter(below).forEach((el) => { revealWords(el); });
    all('[data-reveal="lines"]').filter(below).forEach((el) => { revealLines(el); });
    all('[data-arrive]').filter(below).forEach(arrive);
    all('[data-reveal="cards"]').filter(below).forEach((el) => { revealCards([...el.children] as HTMLElement[]); });
  });
  ScrollTrigger.refresh();
  return () => { stops.forEach((s) => s?.()); context.revert(); stopScroll(); };
}
