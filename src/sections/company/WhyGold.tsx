import { Bloom } from '@/components/Bloom';
import { JsonLd } from '@/components/JsonLd';
import { Shape } from '@/components/Shape';
import { Words } from '@/components/Words';
import type { Page } from '@/content/pages';
import { pageGraph } from '@/lib/seo';

/** About: very large type while bloom, dunes and drop melt into one another with the scroll */
export function WhyGold({ page }: { page: Page }) {
  return (
    <section className="why-gold" data-scene="opening" data-melt>
      <JsonLd data={pageGraph(page)} />
      <div className="why-gold__stage">
        <div className="why-gold__shape is-bloom" data-on="" data-turn=""><Bloom eager className="opening__bloom" /></div>
        <Shape name="dunes" sizes="130vw" className="why-gold__shape is-dunes" />
        <Shape name="drop" sizes="46svh" className="why-gold__shape is-drop" />
        <h1><Words text={page.h1} className="hero-word" /></h1>
        <p className="why-gold__copy hero-late">{page.intro}</p>
      </div>
    </section>
  );
}
