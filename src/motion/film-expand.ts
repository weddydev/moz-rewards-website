import { gsap } from './setup';
import { getTier } from './config';

/** Launch film: starts as a small tilted screen and opens to full width while the section is sticky.
 *  A silent preview plays while it is on screen; a click plays the real film in place, with sound.
 *  Markup: section.film > .film__stage > [data-film-title] + [data-film-frame] (video[data-preview] + button[data-play]) */
export function filmExpand(root: HTMLElement) {
  const frame = root.querySelector<HTMLElement>('[data-film-frame]')!;
  const title = root.querySelector<HTMLElement>('[data-film-title]')!;
  const back = root.querySelector<HTMLElement>('[data-film-shape]');
  const front = gsap.utils.toArray<HTMLElement>('[data-film-card]', root);
  const preview = root.querySelector<HTMLVideoElement>('video[data-preview]');
  const tier = getTier();
  if (tier === 'still') return () => {};
  const phone = innerWidth < 768;
  const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true } });
  tl.fromTo(frame, { scale: phone ? 0.86 : 0.62, yPercent: phone ? 8 : 24, rotateX: phone ? 10 : 16, transformPerspective: 1500 }, { scale: 1, yPercent: 0, rotateX: 0, duration: phone ? 0.4 : 0.72 }, 0);
  // On a phone the frame is small enough for the title and the shape to stay, as in the approved picture m04
  if (!phone) tl.to(title, { yPercent: -60, opacity: 0, duration: 0.3 }, 0.1);
  tl.to({}, { duration: 0.28 }, 0.72); // rests at full size before the page moves on
  if (back && phone) tl.fromTo(back, { yPercent: 7 }, { yPercent: -4.2, duration: 1 }, 0);
  else if (back) tl.fromTo(back, { yPercent: 0, rotate: 0 }, { yPercent: -34, rotate: 6, duration: 0.72 }, 0).to(back, { opacity: 0, duration: 0.3 }, 0.42);
  // The label keeps its reading size while the frame around it grows
  const label = root.querySelector('[data-film-label]');
  if (label && !phone) tl.fromTo(label, { scale: 1.5 }, { scale: 1, duration: 0.72 }, 0);
  // So does the play button, as in the approved picture 24
  const centre = root.querySelector('[data-film-centre]'), play = root.querySelector<HTMLElement>('[data-film-play]');
  if (centre && !phone) tl.fromTo(centre, { scale: 1.34 }, { scale: 1, duration: 0.72 }, 0);
  const stopFollow = play && tier === 'full' ? follow(frame, play) : undefined;
  if (front.length) tl.fromTo(front, { y: 0 }, { y: (i) => (i % 2 ? 150 : 90), duration: 0.72 }, 0);
  // The preview is fetched only when the section is near, and only on strong devices
  const shown = () => { preview!.dataset.on = ''; };
  preview?.addEventListener('playing', shown);
  const seen = new IntersectionObserver(([e]) => {
    if (!preview || tier !== 'full' || root.dataset.playing) return;
    if (e.isIntersecting) { if (!preview.src && preview.dataset.src) preview.src = preview.dataset.src; preview.play().catch(() => {}); } else preview.pause();
  }, { rootMargin: '200px' });
  seen.observe(root);
  return () => { seen.disconnect(); stopFollow?.(); preview?.removeEventListener('playing', shown); tl.scrollTrigger?.kill(); tl.kill(); };
}

/** The play button trails the pointer inside the frame, like the pills elsewhere, and goes home when the pointer leaves */
function follow(frame: HTMLElement, play: HTMLElement) {
  const x = gsap.quickTo(play, 'x', { duration: 0.35, ease: 'power3' }), y = gsap.quickTo(play, 'y', { duration: 0.35, ease: 'power3' });
  const move = (e: PointerEvent) => {
    const box = frame.getBoundingClientRect(), grown = (gsap.getProperty(play.parentElement, 'scaleX') as number) * (box.width / frame.offsetWidth);
    x((e.clientX - box.left - box.width / 2) / grown); y((e.clientY - box.top - box.height / 2) / grown);
  };
  const home = () => { x(0); y(0); };
  frame.addEventListener('pointermove', move, { passive: true }); frame.addEventListener('pointerleave', home);
  return () => { frame.removeEventListener('pointermove', move); frame.removeEventListener('pointerleave', home); };
}
