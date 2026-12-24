import { Fragment } from 'react';
import { bookDemo, getStarted } from '@/content/nav';
import { Button } from './Button';
import { Footer } from './Footer';
import { Shape } from './Shape';

/** The last panel of a page. It lifts off the footer, which waits underneath. */
export function Closing({ title, text }: { title: string; text: string }) {
  return (
    <div className="ending">
      <section className="closing" data-scene="closing">
        <Shape name="closing-wave" sizes="(max-width: 899px) 1100px, 122vw" className="closing__wave" data-speed={0.9} />
        <div className="closing__card glass">
          <h2 data-reveal="words">{title.split('\n').map((l, i) => <Fragment key={l}>{i > 0 && <>{' '}<br /></>}{l}</Fragment>)}</h2>
          <p data-reveal="lines">{text}</p>
          <div className="closing__pills"><Button href={bookDemo.href}>{bookDemo.name}</Button><Button href={getStarted.href} kind="ink">{getStarted.name}</Button></div>
        </div>
        <Shape name="drop" sizes="120px" className="closing__drop" data-speed={1.12} />
        <Shape name="pebble" sizes="150px" className="closing__pebble" data-speed={1.06} />
      </section>
      <div className="closing__shadow" aria-hidden />
      <Footer />
    </div>
  );
}
