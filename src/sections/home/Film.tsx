import { Shape } from '@/components/Shape';
import { film, filmWords } from '@/content/home';
import { FilmPlayer } from './FilmPlayer';

/** H2F. The film's glass frame starts small and tilted, and opens to full width as the visitor scrolls. */
export function Film() {
  return (
    <section className="film" data-scene="film">
      <div className="film__stage">
        <Shape name="endless-loop" sizes="104vw" className="film__loop" data-film-shape="" />
        <div className="film__title" data-film-title><h2>{film.title}</h2><p className="soft">{film.text}</p></div>
        <div className="film__frame glass" data-film-frame>
          <FilmPlayer>
            <Shape name="dunes" sizes="110vw" className="film__dunes" />
            <Shape name="ingot-trio" sizes="45vw" className="film__trio" />
          </FilmPlayer>
          <div className="glass film__card" data-film-label=""><b>{film.card}</b><span>{film.length}</span></div>
        </div>
        <p className="film__caption">{film.caption}</p>
        <p className="sr-only">Every word spoken in the film: {filmWords}</p>
      </div>
    </section>
  );
}
