import { Bracket } from '@/components/Bracket';
import { Button } from '@/components/Button';
import { Lines } from '@/components/Lines';
import { At, Opening, Prop } from '@/components/Opening';
import { PageEnd } from '@/components/Page';
import { RequestForm } from '@/components/RequestForm';
import { Shape } from '@/components/Shape';
import { bookDemo, getStarted } from '@/content/nav';
import { pageFaq } from '@/content/page-faq';
import { getPage } from '@/content/pages';
import { getPlans } from '@/lib/prices';
import { pageMetadata } from '@/lib/seo';
import { u } from '@/lib/u';
import { Price, RegionCalculator, RegionProvider, RegionSelect } from '@/sections/pricing/region';
import { Bento } from '@/sections/shared/Bento';

const page = getPage('/pricing');
export const metadata = pageMetadata(page);
const Included = ({ list }: { list: string[] }) => <ul>{list.map((f) => <li key={f}><i aria-hidden>✓</i>{f}</li>)}</ul>;
const Call = ({ priced, kind }: { priced: boolean; kind: 'ink' | 'gold' }) => priced ? <Button href={getStarted.href} kind={kind}>{getStarted.name}</Button> : <Button href={bookDemo.href} kind={kind}>{bookDemo.name}</Button>;

export default async function PricingPage() {
  const [month, life] = await getPlans();
  return (
    <>
      <main>
        <RegionProvider>
          <Opening page={page} title={'One plan.\nPay your way.'} background="var(--color-canvas)" top={150} size={62} width={430} view={[540, 130, 860, 640]} className="pricing-open" pills={<RegionSelect />}>
            <div className="pricing-open__discs"><Prop name="disc-spiral" l={40} t={470} w={600} /></div>
            <section className="plan is-month" style={{ left: u(560), top: u(150), width: u(390), height: u(600), zIndex: 3 }}>
              <h2>{month.name}</h2><Price prices={month.price} /><p className="plan__period">{month.period}</p><Call priced={Object.keys(month.price).length > 0} kind="ink" /><Included list={month.features} />
            </section>
            <At l={1326} t={124} w={116} h={116} z={2}><Bracket turn={90} className="is-in" /></At>
            <section className="plan is-life" style={{ left: u(972), top: u(150), width: u(396), height: u(600), zIndex: 3 }}>
              <Shape name="bloom" sizes="(max-width: 899px) 100vw, 560px" className="plan__bloom" />
              <div className="glass"><h2>{life.name}</h2><Price prices={life.price} /><p className="plan__period">{life.period}</p><Call priced={Object.keys(life.price).length > 0} kind="gold" /><Included list={life.features} /></div>
            </section>
          </Opening>
          <Bento title={'The same product,\nwhichever way you pay'} text="Nothing held back for a bigger plan. Every shop gets all of it." tiles={[
            { title: 'The counter kit', text: 'A poster, a table tent and an NFC tag, each linked to your own shop page.', span: 7, tint: 'honey', art: <Shape name="tap-base" sizes="(max-width: 899px) 80vw, 600px" /> },
            { title: 'Gold Vault', text: 'A glass ingot for every customer, filling with each approved visit.', span: 5, tall: true, tint: 'pearl', art: <Shape name="ingot-trio" sizes="(max-width: 899px) 80vw, 500px" /> },
            { title: 'Your say at the counter', text: 'Nothing is added until your staff press Approve.', span: 4, tint: 'lilac', art: <div className="glass piece"><b>Aisha Khan</b><span>£8.40 · just now</span><div className="btn btn-gold">Approve +80</div></div> },
            { title: 'Offers when you need them', text: 'Happy hours, Daily Drops and private offers.', span: 3, tint: 'mint', art: <Shape name="reward-box" sizes="300px" /> },
            { title: 'Feedback, kept fair', text: 'Every customer sees the same two choices, whatever rating they give.', span: 6, tint: 'blush', art: <div className="glass piece"><b>“Loved the new menu”</b><span>Sent privately to the shop</span></div> },
            { title: 'Stack the Gold', text: 'A quick game for customers, free to play.', span: 6, tint: 'gold', art: <Shape name="balanced-bars" sizes="(max-width: 899px) 80vw, 400px" /> },
          ]} />
          <section className="outside" id="outside">
            <div className="outside__panel">
              <Shape name="pebble" sizes="(max-width: 899px) 80vw, 560px" />
              <div className="outside__words"><h2 data-reveal="words"><Lines text={'Outside the\nfive regions?'} /></h2><p className="soft" data-reveal="lines">Tell us where you are. We will let you know what is possible for your shop.</p></div>
              <div className="glass"><RequestForm kind="region" button="Tell us where you are" thanks={{ title: 'Thank you', text: 'We have your details and will be in touch.' }} fields={[
                { name: 'name', label: 'Your name', auto: 'name' }, { name: 'place', label: 'Town and country' }, { name: 'contact', label: 'Phone or email' }]} /></div>
            </div>
          </section>
          <section className="calc-section" data-scene="calculator"><RegionCalculator /></section>
        </RegionProvider>
        <PageEnd title={'Before you choose\na plan'} faq={pageFaq.pricing} />
      </main>
      <PageEnd closing={{ title: 'One plan, shown\nat your counter', text: 'Bring your questions. We will bring the tag.' }} />
    </>
  );
}
