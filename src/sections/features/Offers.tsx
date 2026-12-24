import { Button } from '@/components/Button';
import { Opening, Prop, Tag } from '@/components/Opening';
import { Shape } from '@/components/Shape';
import { bookDemo } from '@/content/nav';
import { getPage } from '@/content/pages';
import { Facts } from '../shared/Facts';
import { Marquee } from '../shared/Marquee';
import { BannerMaker } from './BannerMaker';

export function Offers() {
  return (
    <>
      <Opening page={getPage('/features/offers')} title="Turn a quiet Tuesday into a busy one" background="radial-gradient(55.5vw 78svh at 78% 46%, #ffebbb, transparent 70%), linear-gradient(150deg, #fffefb, #e9f7f0)" top={236} width={560} textWidth={440} view={[590, 80, 820, 830]} pills={<Button href={bookDemo.href}>{bookDemo.name}</Button>}>
        <Prop name="ribbon" l={600} t={92} w={800} shadow="0 50px 50px rgb(122 78 6 / .28)" speed={0.95} />
        <Tag l={730} t={200} w={330} r={-5} z={4} className="is-offer" phone={[14, 34]}><span>Happy hour</span><strong>2× gold</strong><em>Tuesday, 2 to 5 pm</em></Tag>
        <Tag l={1000} t={420} w={320} r={4} z={5} order={1} speed={1.1} className="is-offer is-dark" phone={[172, 156]}><span>Daily Drop</span><strong>Free pastry with any coffee</strong><em>12 left today</em></Tag>
        <Tag l={770} t={620} w={300} r={-2} title="Offer is live" text="Sent to 148 customers who opted in" bar={64} order={2} phone={[22, 300]} />
      </Opening>
      <BannerMaker />
      <Marquee title={'Start from\na template'} text="Change the words, set the hours, press go." items={[
        { name: 'Rainy day double', text: 'Twice the gold until the sun comes out', tag: 'Happy hour', tint: 'lilac', art: <Shape name="drop" sizes="280px" /> },
        { name: 'First in the door', text: 'Something small for the first ten today', tag: 'Daily Drop', tint: 'honey', art: <Shape name="ind-cafe" sizes="280px" /> },
        { name: 'Birthday treat', text: 'A private thank you, once a year', tag: 'Private offer', tint: 'blush', art: <Shape name="reward-box" sizes="280px" /> },
        { name: 'Lunch for two', text: 'Extra gold when they bring someone', tag: 'Shop offer', tint: 'mint', art: <Shape name="ind-restaurant" sizes="280px" /> },
        { name: 'We have missed you', text: 'For regulars who have not been in lately', tag: 'Private offer', tint: 'pearl', art: <Shape name="glass-ring" sizes="280px" /> },
        { name: 'New on the shelf', text: 'Gold for trying something for the first time', tag: 'Shop offer', tint: 'gold', art: <Shape name="ind-retail" sizes="280px" /> }]} />
      <Facts title="Four kinds of offer" text="Each one does a different job." head={['Offer', 'Who sees it', 'How long it runs', 'Good for']} rows={[
        ['Shop offer', 'Everyone who visits your page', 'Until you end it', 'Something you always want people to know'],
        ['Daily Drop', 'Everyone, while it lasts', 'One day, in a number you set', 'A reason to come in today'],
        ['Happy hour', 'Everyone, during the hours', 'The days and times you choose', 'Filling the quiet part of the week'],
        ['Private offer', 'Only the customers you pick', 'Until the date you set', 'Birthdays, thank-yous and welcome-backs']]} />
    </>
  );
}
