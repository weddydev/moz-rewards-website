import { Bloom } from '@/components/Bloom';
import { Button } from '@/components/Button';
import { At, Opening, Tag } from '@/components/Opening';
import { PageEnd } from '@/components/Page';
import { Shape } from '@/components/Shape';
import { bookDemo } from '@/content/nav';
import { pageFaq } from '@/content/page-faq';
import { getPage } from '@/content/pages';
import { pageMetadata } from '@/lib/seo';
import { Bento } from '@/sections/shared/Bento';
import { Exploded } from '@/sections/shared/Exploded';

const page = getPage('/features');
export const metadata = pageMetadata(page);

const six = [
  { l: 640, t: 170, title: 'Gold Vault', text: 'Watch it fill', phone: [10, 20] }, { l: 1130, t: 130, title: 'NFC and QR', text: 'Join at the counter', phone: [222, 6] }, { l: 1190, t: 360, title: 'Offers', text: 'Ready in minutes', phone: [262, 118] },
  { l: 1090, t: 640, title: 'Reviews', text: 'Fair for everyone', phone: [230, 250] }, { l: 700, t: 690, title: 'Shop dashboard', text: 'You approve it', phone: [22, 278] }, { l: 610, t: 430, title: 'Stack the Gold', text: 'A minute of fun', phone: [4, 150] },
] as const;

export default function FeaturesPage() {
  return (
    <>
      <main>
        <Opening page={page} title={'Loyalty features\nyour counter\ncan use'} background="radial-gradient(55vw 80svh at 70% 55%, #fff0c9, transparent 72%), linear-gradient(150deg, #fffefb, #f3efff)" top={240} size={64} width={540} textWidth={420} view={[590, 60, 820, 780]} pills={<Button href={bookDemo.href}>{bookDemo.name}</Button>}>
          <div data-turn=""><At l={620} t={70} w={760} h={760} z={1}><Bloom eager className="opening__bloom" /></At></div>
          {six.map((s, i) => <Tag key={s.title} l={s.l} t={s.t} title={s.title} text={s.text} order={i} speed={i % 2 ? 1.1 : 1.04} phone={[s.phone[0], s.phone[1]]} className="is-slim" />)}
        </Opening>
        <Bento title={'Six parts,\none counter'} text="Use all of them or begin with one. They already know each other." tiles={[
          { title: 'Gold Vault', text: 'A glass ingot in place of a stamp card. Rewards open on the way to full.', span: 7, tint: 'honey', href: '/features/gold-vault', art: <Shape name="ingot-75" sizes="(max-width: 899px) 80vw, 600px" /> },
          { title: 'NFC and QR', text: 'One tag by the till and one code on the wall. No app to join.', span: 5, tint: 'lilac', href: '/features/qr-nfc', art: <Shape name="ripple-rings" sizes="(max-width: 899px) 80vw, 500px" /> },
          { title: 'Offers', text: 'Happy hours, Daily Drops and private offers for a quiet Tuesday.', span: 4, tint: 'mint', href: '/features/offers', art: <Shape name="ribbon" sizes="(max-width: 899px) 80vw, 400px" /> },
          { title: 'Reviews', text: 'The same two choices for every customer, every time.', span: 4, tint: 'blush', href: '/features/reviews', art: <div className="glass piece"><b>“Such friendly staff”</b><span>Sent privately to the shop</span></div> },
          { title: 'Stack the Gold', text: 'A small game for the minute before the coffee is ready.', span: 4, tint: 'gold', href: '/features/stack-the-gold', art: <Shape name="balanced-bars" sizes="(max-width: 899px) 80vw, 400px" /> },
          { title: 'Shop dashboard', text: 'Requests, limits, customers and staff, on the tablet you already own.', span: 12, tint: 'pearl', href: '/features/shop-dashboard', art: <Shape name="glass-panels" sizes="(max-width: 899px) 80vw, 500px" /> }]} />
        <Exploded title={'Inside the\ncustomer’s phone'} text="Three layers, from the glass down." shape="phone" layers={[
          { name: 'The request', text: 'One press, sent to your counter.', art: <div className="layer"><b>Just paid?</b><Shape name="drop" sizes="(max-width: 899px) 78vw, 200px" /><span className="btn btn-gold">Request points</span></div> },
          { name: 'The vault', text: 'Gold that rises when your staff approve.', art: <div className="layer is-tinted is-honey"><b>+80 gold</b><Shape name="ingot-75" sizes="300px" /><span>720 of 1,000 gold</span></div> },
          { name: 'The rewards', text: 'What is ready now, and what is close.', art: <div className="layer is-tinted is-lilac"><b>Reward ready</b><Shape name="reward-box" sizes="(max-width: 899px) 78vw, 200px" /><span>Free coffee &amp; cake</span></div> }]} />
        <PageEnd title={'Choosing where\nto begin'} faq={pageFaq.features} />
      </main>
      <PageEnd closing={{ title: 'See all six\nin one sitting', text: 'Pick the one you are curious about and we will start there.' }} />
    </>
  );
}
