import { Bloom } from '@/components/Bloom';
import { Bracket } from '@/components/Bracket';
import { Button } from '@/components/Button';
import { Phone } from '@/components/Phone';
import { Shape } from '@/components/Shape';
import { Words } from '@/components/Words';
import { hero, tap } from '@/content/home';
import { bookDemo, getStarted, social } from '@/content/nav';
import { StoryScreens } from '@/screens/StoryScreens';
import { VaultScreen } from '@/screens/VaultScreen';

/** H1 and H2 share one phone. The hero lifts away while the phone stays and lands above the tap point. */
export function Journey() {
  return (
    <div className="journey">
      <section className="journey__hero hero" data-scene="hero">
        <div className="hero__bloom"><Bloom eager /></div>
        <div className="hero__copy">
          <h1><Words text={hero.title} className="hero-word" /></h1>
          <p className="soft hero-late">{hero.text}</p>
          <div className="hero__pills hero-late"><Button href={bookDemo.href}>{bookDemo.name}</Button><Button href={getStarted.href} kind="ink" short="Start">{getStarted.name}</Button></div>
        </div>
        {social.length > 0 && <ul className="hero__social hero-last">{social.map((s) => <li key={s.href}><a href={s.href} rel="me noopener">{s.name}</a></li>)}</ul>}
        <a href="#one-tap" className="btn btn-clear hero__down hero-last" aria-label="Scroll to the next section">↓</a>
      </section>

      <section id="one-tap" className="journey__next tap" data-scene="tap">
        <h2 className="sr-only">{tap.title}</h2>
        <p className="sr-only">{tap.text}</p>
        <div className="tap__scene" aria-hidden>
          <div className="space tap__cards" data-tilt>
            {tap.objects.map((o) => <div key={o.at} className={`float tap__${o.at}${o.at === 'ring' || o.at === 'key' ? ' far' : ''}`}><Shape name={o.shape} sizes="270px" /></div>)}
            {tap.words.map((w) => <div key={w.at} className={`float tap__${w.at}`}><b>{w.text}</b></div>)}
          </div>
          <i className="tap__ring" data-ring /><i className="tap__ring" data-ring /><i className="tap__ring" data-ring />
          <Shape name="tap-base" sizes="470px" className="tap__base" />
          <i className="tap__glow" data-glow />
          <div className="tap__land" data-land />
          <div className="tap__still"><Bracket className="tap__bracket" /><Phone label="Moz Rewards app showing 80 gold added"><VaultScreen title="+80 gold" line="720 of 1,000 gold" sub="1 more visit to your reward" action="Request points" /></Phone></div>
        </div>
      </section>

      <div className="journey__rail">
        <div className="journey__sticky">
          <div className="journey__phone" data-journey-phone>
            <div className="hero-phone">
              <div data-dip>
                <Bracket className="tap__bracket" />
                <Phone label="The Moz Rewards app: a customer taps, collects 80 gold and unlocks a free coffee and cake"><StoryScreens /></Phone>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="journey__front" aria-hidden>
        <div className="tap__scene"><div className="glass tap__glass"><b>{tap.card.title}</b><span>{tap.card.text}</span><i><i /></i></div></div>
      </div>
    </div>
  );
}

