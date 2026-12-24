import Link from 'next/link';
import { Lines } from '@/components/Lines';
import { Phone } from '@/components/Phone';
import { Shape } from '@/components/Shape';
import { split } from '@/content/home';
import { VaultScreen } from '@/screens/VaultScreen';

const Copy = ({ side }: { side: { tag: string; title: string; text: string } }) => (
  <div className="split__copy"><span>{side.tag}</span><h3>{side.title}</h3><p>{side.text}</p></div>
);
const phone = { width: 238, height: 506, radius: 40 };

/** H3. Two cards that swap widths; the art stays where it is and is uncovered. Each card is one link. */
export function Split() {
  const { shop, customer } = split;
  return (
    <section className="split-section" data-scene="split">
      <div className="section-head is-centred"><h2 data-reveal="words"><Lines text={split.title} /></h2><p className="soft" data-reveal="lines">{split.text}</p></div>
      <div className="split">
        <Link href={shop.href} className="split__card is-shop" data-card="1" data-pill={shop.pill}>
          <div className="split__tiles" aria-hidden>{split.tiles.map(([k, v]) => <div key={k} className="glass"><span>{k}</span><b>{v}</b></div>)}</div>
          <Copy side={shop} />
        </Link>
        <Link href={customer.href} className="split__card is-customer" data-card="2" data-pill={customer.pill}>
          <div className="split__art" aria-hidden>
            <Shape name="ribbon" sizes="(max-width: 899px) 400px, 660px" className="split__ribbon" />
            <Phone label="Gold added" {...phone} className="split__phone is-a"><VaultScreen title="+80 gold" line="720 of 1,000 gold" sub="1 more visit to your reward" action="Request points" /></Phone>
            <Phone label="Reward ready" {...phone} className="split__phone is-b"><VaultScreen title="Reward ready" levels={[100]} line="1,000 of 1,000" sub="Free coffee & cake" action="Claim it" /></Phone>
          </div>
          <span className="btn btn-gold split__pill"><i className="btn__dot" aria-hidden />{customer.pill}</span>
          <Copy side={customer} />
        </Link>
      </div>
    </section>
  );
}
