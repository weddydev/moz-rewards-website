'use client';
import { type MouseEvent, type ReactNode } from 'react';
import { Button } from '@/components/Button';
import { film } from '@/content/home';
import { FilmControls } from './FilmControls';
import { useFilm } from './use-film';

/** The film plays in place, with sound, when somebody asks for it. Nothing is downloaded before that except the silent preview,
 *  which film-expand.ts starts on strong devices. Without JavaScript the play button is a plain link to the film. */
export function FilmPlayer({ children }: { children: ReactNode }) {
  const player = useFilm(), { screen, video, state, play } = player;
  const press = (e: MouseEvent) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); e.stopPropagation(); play(); };
  const waiting = state === 'idle' || state === 'loading' || state === 'failed';

  return (
    <div ref={screen} className="film__screen film__poster" data-state={state} onClick={state === 'idle' ? play : undefined}>
      {children}
      <video data-preview data-src={film.preview} muted loop playsInline preload="none" aria-hidden tabIndex={-1} />
      <video ref={video} className="film__video" playsInline preload="none" aria-label={film.card} onClick={() => { if (matchMedia('(hover: hover)').matches) player.toggle(); }} />
      {waiting && (
        <div className="film__centre" data-film-centre>
          <span className="film__follow" data-film-play aria-busy={state === 'loading'}>
            <a href={film.small} className="btn btn-clear film__play" aria-label="Play the launch film" onClick={press}><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M6 4.6c0-1.3 1.4-2.1 2.5-1.4l11.2 7.4c1 .7 1 2.1 0 2.8L8.5 20.8C7.4 21.5 6 20.7 6 19.4z" /></svg></a>
          </span>
        </div>
      )}
      <p className={state === 'failed' ? 'glass film__sorry' : 'sr-only'} role="status">{state === 'loading' ? 'The film is loading' : state === 'failed' ? 'The film did not load. Please try again.' : ''}</p>
      {state === 'playing' && <FilmControls player={player} />}
      {state === 'ended' && (
        <div className="film__centre"><div className="glass film__end">
          <p>{film.end}</p>
          <div><button type="button" className="btn btn-clear" onClick={play} autoFocus>Watch again</button><Button href="/book-a-demo">Book a demo</Button></div>
        </div></div>
      )}
    </div>
  );
}
