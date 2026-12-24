import { useEffect, useRef, useState } from 'react';
import { film } from '@/content/home';

type State = 'idle' | 'loading' | 'playing' | 'ended' | 'failed';
type AppleVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void };
type Net = Navigator & { connection?: { saveData?: boolean; effectiveType?: string } };

/** Phones and slow or metered connections get the smaller copy, which is still sharper than a phone needs */
function pickFile(width: number) {
  const net = (navigator as Net).connection;
  return width > 600 && width * devicePixelRatio > 1000 && !net?.saveData && (net?.effectiveType ?? '4g') === '4g' ? film.large : film.small;
}

export function useFilm() {
  const screen = useRef<HTMLDivElement>(null), video = useRef<HTMLVideoElement>(null);
  const [state, setState] = useState<State>('idle');
  const [paused, setPaused] = useState(true), [muted, setMuted] = useState(false), [full, setFull] = useState(false);
  const [time, setTime] = useState(0);

  useEffect(() => {
    const v = video.current!, root = screen.current!.closest<HTMLElement>('.film')!;
    const on: [string, () => void][] = [
      ['playing', () => { setState('playing'); setPaused(false); }], ['pause', () => setPaused(true)], ['play', () => setPaused(false)],
      ['timeupdate', () => setTime(v.currentTime)], ['volumechange', () => setMuted(v.muted)],
      ['ended', () => { if (document.fullscreenElement) document.exitFullscreen(); setState('ended'); }],
      ['error', () => { delete root.dataset.playing; setState('failed'); }],
    ];
    on.forEach(([name, run]) => v.addEventListener(name, run));
    const screenChange = () => setFull(document.fullscreenElement === screen.current);
    document.addEventListener('fullscreenchange', screenChange);
    // Scrolling away pauses the film
    const seen = new IntersectionObserver(([e]) => { if (!e.isIntersecting && !document.fullscreenElement) v.pause(); }, { threshold: 0.25 });
    seen.observe(screen.current!);
    return () => { on.forEach(([name, run]) => v.removeEventListener(name, run)); document.removeEventListener('fullscreenchange', screenChange); seen.disconnect(); v.pause(); };
  }, []);

  /** Starts from the beginning. The browser allows sound only when play() is called inside the click itself. */
  const play = () => {
    const v = video.current!, root = screen.current!.closest<HTMLElement>('.film')!;
    if (!v.src || v.error) v.src = pickFile(screen.current!.offsetWidth);
    root.dataset.playing = 'true';
    root.querySelector<HTMLVideoElement>('video[data-preview]')?.pause();
    v.currentTime = 0; setTime(0); setState('loading');
    v.play().catch((e: Error) => { if (e.name !== 'AbortError') { delete root.dataset.playing; setState('failed'); } });
    openFully(root);
  };
  const toggle = () => { const v = video.current!; if (v.paused) v.play().catch(() => {}); else v.pause(); };
  const seek = (to: number) => { const v = video.current!; v.currentTime = Math.min(film.seconds - 0.1, Math.max(0, to)); setTime(v.currentTime); };
  const mute = () => { const v = video.current!; v.muted = !v.muted; };
  const fullScreen = () => {
    const el = screen.current!, v = video.current as AppleVideo;
    if (document.fullscreenElement) document.exitFullscreen();
    else if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
    else v.webkitEnterFullscreen?.(); // iPhone: only the film itself can fill the screen
  };
  return { screen, video, state, paused, muted, full, time, play, toggle, seek, mute, fullScreen };
}
export type FilmState = ReturnType<typeof useFilm>;

/** Scrolls to the point where the frame is at its full size, unless it is there already */
async function openFully(root: HTMLElement) {
  const { getLenis } = await import('@/motion/setup');
  const room = root.offsetHeight - innerHeight, top = root.getBoundingClientRect().top + scrollY;
  const lenis = getLenis();
  if (!lenis || room < innerHeight * 0.3) return;
  const from = top + room * (innerWidth < 768 ? 0.4 : 0.74), to = top + room * 0.96;
  if (scrollY < from || scrollY > to) lenis.scrollTo(Math.min(to, Math.max(from, scrollY)));
}
