import Link from 'next/link';
import { Lines } from '@/components/Lines';
import { Shape } from '@/components/Shape';
import { Slider } from '@/components/Slider';
import { regionCards } from '@/content/home';
import { regions } from '@/content/nav';

/** H7. Region cards lead to prices in that currency. Shapes stand in until the owner's street photos arrive. */
export function Regions() {
  return (
    <section className="regions" data-scene="regions">
      <div className="section-head"><h2 data-reveal="words"><Lines text={regionCards.title} /></h2><p className="soft" data-reveal="lines">{regionCards.text}</p></div>
      <Slider label="Regions">
        <ul data-reveal="cards">
          {regionCards.cards.map((c) => {
            const r = regions.find((x) => x.code === c.code)!;
            return (
              <li key={c.code}>
                <Link href={`/pricing?region=${c.code}`} prefetch={false} className={`region is-${c.code}`} data-pill={c.hello}>
                  <Shape name={c.shape} sizes="380px" />
                  <span className="glass region__chip">{c.code.toUpperCase()}</span>
                  <div><h3>{r.name}</h3><p>Prices in {r.currency}</p></div>
                </Link>
              </li>
            );
          })}
        </ul>
      </Slider>
    </section>
  );
}
