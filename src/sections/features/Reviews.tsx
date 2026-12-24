import { At, Opening, Prop, Tag } from '@/components/Opening';
import { Phone } from '@/components/Phone';
import { getPage } from '@/content/pages';
import { Btn, Pic, Scr } from '@/screens/PhoneScreens';
import { RateScreen } from '@/screens/RateScreen';
import { Compare } from '../shared/Compare';
import { Moments } from '../shared/Moments';

/** Legally sensitive (UK DMCC Act). It says what the product does and nothing more; both buttons always look the same. */
export function Reviews() {
  return (
    <>
      <Opening page={getPage('/features/reviews')} title={'Honest feedback,\nwithout the awkward ask'} align="centre" top={112} size={72} background="linear-gradient(180deg, #f1ecff 0, #fff6e0 50%, #f9dd9a 100%)" view={[440, 390, 560, 510]}>
        <Prop name="dunes" l={-130} t={330} w={1700} className="is-wide-prop" speed={0.95} />
        <At l={528} t={408} z={4}><Phone label="Rate your visit, then choose: post on Google, or send to the shop privately" width={384} height={810} radius={61} pad={10}><RateScreen /></Phone></At>
        <Tag l={150} t={560} w={270} title="“Loved the new menu”" text="Sent privately to the shop" phone={false} />
        <Tag l={1020} t={640} w={270} title="Same two choices" text="For every rating, every time" order={1} phone={false} />
      </Opening>
      <Moments title={'Rate. Choose.\nDone.'} label="The customer's phone: a rating, the same two choices, then a thank you" tint="blush" moments={[
        { title: 'Rate', text: 'After a visit the customer gives it one to five stars and can pick a word or two.', screen: <RateScreen n={3} /> },
        { title: 'Choose', text: 'Post on Google, or send it to the shop privately. Both buttons look the same and both are always there, for one star and for five.', screen: <RateScreen n={5} /> },
        { title: 'Done', text: 'That is all. No gold is given for a review, public or private.', screen: <Scr title="Thank you" sub="Your visit to Brew & Bloom Café" tint="mint"><Pic name="pebble" tint="blush" /><Btn kind="clear">Back to my vault</Btn></Scr> }]} />
      <Compare title={'What we do,\nwhat we never do'} left="We never" right="We do" rows={[
        { name: 'The choices', left: 'Hide or change a button because of the rating', right: 'Show the same two buttons to everybody' },
        { name: 'The look', left: 'Make one choice bigger, brighter or first in line', right: 'Give both the same size, colour and weight' },
        { name: 'The gold', left: 'Give gold, offers or rewards for a review', right: 'Keep gold for purchases your staff approve' },
        { name: 'The words', left: 'Write, edit or suggest what a customer says', right: 'Pass on what they wrote, as they wrote it' }]} />
      <section className="quiet"><p data-reveal="words">A review is only useful when everyone was free to write it.</p></section>
    </>
  );
}
