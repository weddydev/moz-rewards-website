import { Button } from '@/components/Button';
import { Lines } from '@/components/Lines';
import { At, Opening, Prop, Tag } from '@/components/Opening';
import { PageEnd } from '@/components/Page';
import { Phone } from '@/components/Phone';
import { androidApp } from '@/content/nav';
import { pageFaq } from '@/content/page-faq';
import { getPage } from '@/content/pages';
import { pageMetadata } from '@/lib/seo';
import { Confirm, PressAdd, PressShare } from '@/screens/IosScreens';
import { VaultScreen } from '@/screens/VaultScreen';
import { ShopCode } from '@/sections/company/ShopCode';

const page = getPage('/get-the-app');
export const metadata = pageMetadata(page);

const steps = [
  { title: 'Press Share', text: 'Open Moz Rewards in Safari, then press the Share button.', tint: 'lilac', view: <PressShare /> },
  { title: 'Add to Home Screen', text: 'Scroll down the list until you see it.', tint: 'honey', view: <PressAdd /> },
  { title: 'Press Add', text: 'The icon joins your other apps. Open it from there next time.', tint: 'mint', view: <Confirm /> },
];

export default function GetTheAppPage() {
  return (
    <>
      <main>
        <Opening page={page} align="centre" top={124} background="linear-gradient(180deg, #eef8f3, #fff9ea 45%, #fbe3a6)" view={[270, 290, 900, 610]} pills={<><Button href={androidApp}>Get it for Android</Button><Button href="#iphone" kind="ink">Add it on iPhone</Button></>}>
          <Prop name="archway" l={270} t={300} w={900} shadow="0 50px 40px rgb(94 60 4 / .25)" speed={0.95} />
          <At l={586} t={440} z={4}><Phone label="A full ingot: the reward is ready" width={268} height={570} radius={44}><VaultScreen title="Reward ready" levels={[100]} line="1,000 of 1,000 gold" sub="Show this at the counter" action="Claim it" eager /></Phone></At>
          <Tag l={180} t={560} w={250} title="Works without an app too" text="Opens in any phone browser" phone={false} /><Tag l={1010} t={620} w={250} title="Every shop, one vault" text="All your gold in one place" order={1} phone={false} />
        </Opening>
        <section className="iphone" id="iphone">
          <div className="section-head" style={{ padding: 0 }}><h2 data-reveal="words"><Lines text={'On iPhone,\nin three steps'} /></h2><p className="soft" data-reveal="lines">On iPhone, Moz Rewards is a web app. You add it from Safari and not from the App Store.</p></div>
          <ol data-reveal="cards">{steps.map((s, i) => <li key={s.title} className={`is-${s.tint}`}><Phone label={`Step ${i + 1}: ${s.title}`} width={236} height={400} radius={38}>{s.view}</Phone><div><h3>{i + 1}. {s.title}</h3><p>{s.text}</p></div></li>)}</ol>
        </section>
        <ShopCode />
        <PageEnd title={'About\nthe app'} faq={pageFaq.app} />
      </main>
      <PageEnd closing={{ title: 'Own a shop?', text: 'Put a tag on your counter and your regulars can start collecting.' }} />
    </>
  );
}
