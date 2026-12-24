import { Button } from '@/components/Button';
import { At, Opening, Prop, Tag } from '@/components/Opening';
import { Phone } from '@/components/Phone';
import { bookDemo, getStarted } from '@/content/nav';
import { getPage } from '@/content/pages';
import { Boxes, Btn, Input, Pic, Scr } from '@/screens/PhoneScreens';
import { VaultScreen } from '@/screens/VaultScreen';
import { BigNumber } from '../shared/BigNumber';
import { Moments } from '../shared/Moments';
import { PhotoWall } from '../shared/PhotoWall';

export function QrNfc() {
  return (
    <>
      <Opening page={getPage('/features/qr-nfc')} title={'One tap.\nThey’re in.'} group={{ name: 'Product', href: '/features' }} background="radial-gradient(62.5vw 69svh at 74% 66%, #ffe9b4, transparent 70%), linear-gradient(160deg, #fffefb, #f3efff)" top={250} view={[560, 70, 860, 840]}
        pills={<><Button href={bookDemo.href}>{bookDemo.name}</Button><Button href={getStarted.href} kind="ink">{getStarted.name}</Button></>}>
        <Prop name="ripple-rings" l={500} t={330} w={980} shadow="0 40px 40px rgb(94 60 4 / .28)" speed={0.94} />
        <At l={500} t={330} w={980} h={784} z={1} speed={0.94} className="rings-light" />
        <At l={880} t={92} z={5} r={8} className="has-ground"><Phone label="A new customer's vault: 100 of 1,000 gold" width={262} height={556} radius={43}><VaultScreen title="Welcome in" levels={[25]} line="100 of 1,000 gold" sub="Your first gold is in the vault" action="Collect points" eager /></Phone></At>
        <Tag l={1160} t={250} w={214} title="Joined in 4 taps" text="Phone number, code, done" className="is-slim" phone={[222, 70]} />
        <Tag l={640} t={600} w={200} title="Or scan the QR" text="Same page, any camera" order={1} className="is-slim" phone={[12, 216]} />
      </Opening>
      <BigNumber line="4 taps" text="Touch the tag, enter a phone number, enter the code, collect. That is the whole first visit. After that it is one touch and a request." shape="glass-ring" tint="lilac" />
      <Moments title={'The first visit,\nfrom touch to gold'} label="The customer's phone: the shop page opens, a phone number, a code, and they are in" side="left" tint="honey" moments={[
        { title: 'Tap', text: 'The phone touches the tag. Newer phones need nothing switched on; any other phone can scan the code beside it.', screen: <Scr title="Brew & Bloom Café" sub="Camden" tint="gold"><Pic name="tap-base" /><Btn>Join in</Btn></Scr> },
        { title: 'Phone number', text: 'No form and no password. The number is the account, so a lost phone does not mean lost gold.', screen: <Scr title="Your phone number" sub="So your gold is safe"><Input>+44 7700 900123</Input><Pic name="pebble" tint="lilac" /><Btn kind="ink">Send my code</Btn></Scr> },
        { title: 'Code', text: 'A short code arrives by message. Typing it in proves the number belongs to them.', screen: <Scr title="Enter your code" sub="Sent to +44 7700 900123"><Boxes text="48213" /><Pic name="glass-ring" tint="mint" /><Btn kind="ink">Continue</Btn></Scr> },
        { title: 'In', text: 'The vault opens with an ingot from your shop. The next purchase can start to fill it.', screen: <VaultScreen title="Welcome in" levels={[25]} line="100 of 1,000 gold" sub="Your first gold is in the vault" action="Collect points" /> }]} />
      <PhotoWall title={'Where the\ntag lives'} text="Anywhere a customer already pauses with a phone in hand." pictures={[
        { shape: 'tap-base', name: 'By the till', tint: 'honey' }, { shape: 'ind-restaurant', name: 'On the table', tint: 'mint' }, { shape: 'archway', name: 'On the door', tint: 'lilac' }, { shape: 'glass-panels', name: 'On the receipt', tint: 'pearl' }]} />
    </>
  );
}
