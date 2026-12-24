import { useEffect, useEffectEvent, useState, type CSSProperties } from 'react';
import { film } from '@/content/home';
import type { FilmState } from './use-film';

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const icons = {
  play: 'M7 4.5 19.5 12 7 19.5z', pause: 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z',
  sound: 'M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM14.5 9a4 4 0 0 1 0 6M17 6.5a7.5 7.5 0 0 1 0 11', silent: 'M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15 9.5l5 5M20 9.5l-5 5',
  open: 'M5 9.5V5h4.5M14.5 5H19v4.5M19 14.5V19h-4.5M9.5 19H5v-4.5', close: 'M9.5 5v4.5H5M19 9.5h-4.5V5M14.5 19v-4.5H19M5 14.5h4.5V19',
};
function Key({ icon, label, onClick, focus }: { icon: keyof typeof icons; label: string; onClick: () => void; focus?: boolean }) {
  const solid = icon === 'play' || icon === 'pause';
  return <button type="button" aria-label={label} onClick={onClick} autoFocus={focus}><svg viewBox="0 0 24 24" fill={solid ? 'currentColor' : 'none'} stroke={solid ? 'none' : 'currentColor'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={icons[icon]} /></svg></button>;
}

/** Our own controls in a glass strip. They leave after two quiet seconds, and stay while the film is paused or a control has the keyboard. */
export function FilmControls({ player }: { player: FilmState }) {
  const { screen, paused, muted, full, time, toggle, seek, mute, fullScreen } = player;
  const [quiet, setQuiet] = useState(false);

  useEffect(() => {
    const el = screen.current!;
    let timer = 0;
    const wake = () => { setQuiet(false); clearTimeout(timer); timer = window.setTimeout(() => setQuiet(true), 2000); };
    const names = ['pointermove', 'pointerdown', 'keydown', 'focusin'] as const;
    names.forEach((n) => el.addEventListener(n, wake)); wake();
    return () => { clearTimeout(timer); names.forEach((n) => el.removeEventListener(n, wake)); };
  }, [screen]);

  const press = useEffectEvent((e: KeyboardEvent) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const onButton = (e.target as HTMLElement).closest('button');
    const key = e.key.toLowerCase();
    if (key === ' ' && !onButton) toggle();
    else if (key === 'arrowright' || key === 'arrowup') seek(time + 5);
    else if (key === 'arrowleft' || key === 'arrowdown') seek(time - 5);
    else if (key === 'm') mute(); else if (key === 'f') fullScreen(); else return;
    e.preventDefault();
  });
  // One listener for the whole visit: one that is replaced while a key is being handled misses that key
  useEffect(() => {
    const el = screen.current!, listen = (e: KeyboardEvent) => press(e);
    el.addEventListener('keydown', listen);
    return () => el.removeEventListener('keydown', listen);
  }, [screen]);

  return (
    <div className="glass film__keys" data-quiet={quiet && !paused ? '' : undefined}>
      <Key icon={paused ? 'play' : 'pause'} label={paused ? 'Play' : 'Pause'} onClick={toggle} focus />
      <span className="film__time">{clock(time)}<i> / {clock(film.seconds)}</i></span>
      <input type="range" min={0} max={film.seconds} step={0.1} value={time} onChange={(e) => seek(+e.target.value)} aria-label="Position in the film" aria-valuetext={`${clock(time)} of ${clock(film.seconds)}`} style={{ '--at': `${(time / film.seconds) * 100}%` } as CSSProperties} />
      <Key icon={muted ? 'silent' : 'sound'} label={muted ? 'Turn the sound on' : 'Turn the sound off'} onClick={mute} />
      <Key icon={full ? 'close' : 'open'} label={full ? 'Leave full screen' : 'Full screen'} onClick={fullScreen} />
    </div>
  );
}
