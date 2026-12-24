import type { ReactNode } from 'react';
import { Calculator } from '@/components/Calculator';
import { Shape } from '@/components/Shape';
import type { Question } from '@/content/faq';
import { getPage } from '@/content/pages';
import { Btn, Card, Pic, Scr } from '@/screens/PhoneScreens';
import { VaultScreen } from '@/screens/VaultScreen';
import { BigNumber } from '../shared/BigNumber';
import { Compare } from '../shared/Compare';
import { Exploded } from '../shared/Exploded';
import { Facts } from '../shared/Facts';
import { FillLine } from '../shared/FillLine';
import { GlassStack } from '../shared/GlassStack';
import { Marquee } from '../shared/Marquee';
import { Moments } from '../shared/Moments';
import { PhotoWall } from '../shared/PhotoWall';
import { Timeline } from '../shared/Timeline';
import { TradeOpening } from './TradeOpening';

type Trade = { body: ReactNode; faqTitle: string; faq: Question[]; closing: { title: string; text: string } };
const Sum = ({ title, start }: { title: string; start: { customers: number; spend: number; days: number; share: number } }) => <section className="calc-section" data-scene="calculator"><Calculator title={title} start={start} /></section>;

const cafes: Trade = {
  body: (
    <>
      <TradeOpening page={getPage('/for/cafes')} stage={['#fff3cf', '#edb945']} object={{ name: 'ind-cafe', l: 790, t: 150, w: 640 }} top={{ title: 'Morning queue', text: 'Tap, pay, go. Nobody waits.' }} bottom={{ title: 'Happy hour, 2 to 5', text: 'Double gold on quiet afternoons', bar: 58 }}
        screen={{ label: 'A café customer’s vault: 720 of 1,000 gold', view: <VaultScreen title="+80 gold" line="720 of 1,000 gold" sub="1 more visit to your reward" action="Request points" eager /> }} />
      <BigNumber line="The 10th coffee" text="Everybody knows how it works. The difference is that nobody has to find a card under the oat milk receipts to get it." shape="disc-spiral" size={0.75} cut={62} tint="honey" />
      <Timeline title={'One day\nin a café'} text="An example of how gold can fit between the first cup and the last." stations={[
        { when: '7:00', title: 'Doors open', text: 'The commuters tap with one hand and hold a keep-cup in the other.' },
        { when: '8:15', title: 'The queue is out of the door', text: 'Requests arrive on the tablet while the milk steams. Approve, approve, approve.' },
        { when: '11:00', title: 'Laptops and flat whites', text: 'The people who stay longest see today’s Daily Drop: a pastry with the second cup.' },
        { when: '14:00', title: 'It goes quiet', text: 'Happy hour begins by itself. Double gold until five, and the school run knows it.' },
        { when: '17:00', title: 'Chairs up', text: 'The owner looks at one screen: who came in, who came back and what they said.' }]} />
      <Sum title={'If a few came\nback for a second'} start={{ customers: 120, spend: 5, days: 26, share: 5 }} />
    </>
  ),
  faqTitle: 'Asked by\ncafé owners',
  faq: [
    { q: 'Will it slow down the morning queue?', a: 'It is made to sit beside the queue, not in it. The customer taps and sends the request while the coffee is being made, and your barista approves it when a hand is free. Nobody has to stop at the till, find a card or spell an email address.' },
    { q: 'Can I keep “buy nine, get one free”?', a: 'Yes, you can set the gold so that a full ingot is worth the tenth coffee. You could also add something small on the way, such as an extra shot halfway through. Regulars understand it straight away, because it is the idea they already know from paper cards.' },
    { q: 'What about people who only buy one coffee a week?', a: 'Their gold waits for them. An ingot fills at the customer’s own pace, and an early milestone gives slower visitors something to reach. You can also see who has not been in for a while and send them a private offer, if they have agreed to hear from you.' },
    { q: 'Does it work with keep-cups and pre-orders?', a: 'It works with any sale your staff can check. If you give extra gold for a keep-cup, the barista can see the cup and approve the amount. For pre-orders, the customer asks for points when they collect, so the person at the counter still has the final say.' }],
  closing: { title: 'Let us buy you\na coffee’s worth of time', text: 'A short demo, before the lunch rush.' },
};

const restaurants: Trade = {
  body: (
    <>
      <TradeOpening page={getPage('/for/restaurants')} stage={['#f2fcf7', '#a9dcc4']} object={{ name: 'ind-restaurant', l: 716, t: 220, w: 690 }} top={{ title: 'Table 6', text: 'Scanned while reading the menu' }} bottom={{ title: 'Wednesday tables', text: 'Extra gold from 6 to 8 pm', bar: 44 }}
        screen={{ label: 'A diner’s vault: gold added with the bill', view: <VaultScreen kicker="Olive & Ember" title="+420 gold" levels={[50]} line="1,260 of 2,500 gold" sub="Halfway to dessert on us" action="See rewards" eager /> }} />
      <Moments title={'One dinner,\nand the next one'} label="A diner's phone: the table tent, the bill, then a midweek offer" side="left" tint="mint" moments={[
        { title: 'The table tent', text: 'It stands between the salt and the candle. Somebody scans it while the others argue about starters.', screen: <Scr title="Table 6" sub="Olive & Ember" tint="mint"><Pic name="ind-restaurant" tint="mint" /><Btn>Join in</Btn></Scr> },
        { title: 'The bill', text: 'When the bill is paid, the diner sends the amount. The waiter approves it on the way back from the till.', screen: <Scr title="What was the bill?" sub="Olive & Ember"><div className="scr-p__input">£42.00</div><Pic name="glass-panels" /><Btn>Request points</Btn></Scr> },
        { title: 'Back midweek', text: 'Their vault shows a Wednesday offer. The table you could not fill has a reason to be booked.', screen: <Scr title="Wednesday, 6 to 8" sub="Just for regulars" tint="gold"><Pic name="ribbon" tint="blush" /><Card title="Double gold" text="On your whole bill" /><Btn kind="ink">See the menu</Btn></Scr> }]} />
      <PhotoWall title={'From the first\nseat to the last'} text="Every part of the evening has a place for it." pictures={[
        { shape: 'archway', name: 'At the door', tint: 'lilac' }, { shape: 'ind-restaurant', name: 'On the pass', tint: 'mint' }, { shape: 'glass-panels', name: 'On the table', tint: 'honey' }, { shape: 'reward-box', name: 'With dessert', tint: 'blush' }, { shape: 'glass-ring', name: 'At the bar', tint: 'pearl' }]} />
      <Sum title={'If some tables\ncame back midweek'} start={{ customers: 45, spend: 38, days: 24, share: 3 }} />
    </>
  ),
  faqTitle: 'Asked by\nrestaurateurs',
  faq: [
    { q: 'Who sends the request when a table splits the bill?', a: 'Each person can ask for points for their own share, or one person can ask for the whole amount. Your waiter sees every request with its amount before approving it, so the total can be checked against the bill. How you handle a shared table is your decision.' },
    { q: 'Do waiters need a tablet on the floor?', a: 'No, one screen by the till or the pass is enough. Waiters can approve requests as they take payment, or do several together when they are back at the station. If your team already carries phones for orders, they can also sign in on those with their own access.' },
    { q: 'Does it work for tasting menus and set lunches?', a: 'Yes, because gold follows the amount spent and not the number of dishes. You choose how much gold each pound adds and what a full ingot is worth. A set lunch might earn less than dinner, and a midweek offer can add more when the room needs filling.' },
    { q: 'Can diners use it without joining in at the table?', a: 'Yes, there is no pressure to scan anything. The table tent can sit quietly beside the menu, and a diner can also tap the tag on the way out. Anyone who would rather not take part simply pays the bill as usual, and nothing about the meal changes.' }],
  closing: { title: 'Save us the\nquiet table', text: 'Ask for a demo between lunch and dinner.' },
};

const retail: Trade = {
  body: (
    <>
      <TradeOpening page={getPage('/for/retail')} size={60} stage={['#f7f5ff', '#c4bbf2']} object={{ name: 'ind-retail', l: 790, t: 128, w: 580 }} top={{ title: 'No sale sign needed', text: 'Your prices stay your prices' }} bottom={{ title: 'Daily Drop, 9 left', text: 'A small gift with any purchase', bar: 40 }}
        screen={{ label: 'A shopper’s vault: 640 of 1,500 gold', view: <VaultScreen kicker="Thread & Thistle" title="+64 gold" levels={[50]} line="640 of 1,500 gold" sub="Next: early access to new stock" action="Request points" eager /> }} />
      <Marquee title={'Daily Drops that\nsuit a shop floor'} text="One day each, in a number you set." items={[
        { name: 'First look', text: 'New stock, shown to regulars before the window changes', tag: 'Ten today', tint: 'lilac', art: <Shape name="glass-panels" sizes="280px" /> },
        { name: 'Free wrapping', text: 'For anything bought as a present', tag: 'All day', tint: 'blush', art: <Shape name="reward-box" sizes="280px" /> },
        { name: 'Bring a bag', text: 'Extra gold for using your own', tag: 'All day', tint: 'mint', art: <Shape name="ind-retail" sizes="280px" /> },
        { name: 'The odd one out', text: 'The last of a line goes to whoever asks first', tag: 'One only', tint: 'honey', art: <Shape name="pebble" sizes="280px" /> },
        { name: 'Second basket', text: 'More gold for coming in twice this week', tag: 'Until Sunday', tint: 'pearl', art: <Shape name="balanced-bars" sizes="280px" /> }]} />
      <Compare title={'Discount day,\nor gold day'} left="A discount day" right="A gold day" rows={[
        { name: 'The price', left: 'Comes down', right: 'Stays on the label' }, { name: 'Who it is for', left: 'Whoever walks past', right: 'People who will walk past again' },
        { name: 'The day after', left: 'Full price feels expensive', right: 'There is gold waiting to be used' }, { name: 'What it teaches', left: 'Wait for the next sale', right: 'Come in when you need something' }]} />
      <Sum title={'If browsers\nbecame regulars'} start={{ customers: 40, spend: 24, days: 26, share: 4 }} />
    </>
  ),
  faqTitle: 'Asked by\nshopkeepers',
  faq: [
    { q: 'Is this better than running a sale?', a: 'It does a different job. A sale clears stock and brings in people looking for a price. Gold rewards someone for coming back, and your labels stay as they are. Many shops need both at different times of year, so you can still hold a sale and use gold for the rest.' },
    { q: 'What happens to gold when something is returned?', a: 'If you refund a purchase, your staff can correct the gold that was given for it. It helps to say so on your shop page, so customers know what to expect. Your usual returns policy and the customer’s legal rights stay exactly as they are, because gold does not replace either.' },
    { q: 'Can I reward something other than spending?', a: 'Yes, some shops add a little extra gold for bringing a bag, visiting on a quiet day or trying a new range. You write the offer and your staff approve it at the counter. The only thing we never allow is gold in return for a review, whether it is good or bad.' },
    { q: 'Do I need to connect my till?', a: 'No, Moz Rewards runs beside your till and does not need to be wired into it. The customer enters the amount, your staff compare it with the receipt and approve it. That keeps the setup simple for a small shop, and you can start without calling the company that looks after your till.' }],
  closing: { title: 'Keep the prices.\nKeep the people.', text: 'See how a gold day would look in your shop.' },
};

const beauty: Trade = {
  body: (
    <>
      <TradeOpening page={getPage('/for/beauty')} size={58} stage={['#fff4f0', '#efc0a8']} object={{ name: 'ind-beauty', l: 800, t: 120, w: 550 }} top={{ title: 'Rebooked before leaving', text: 'Six weeks from today, 10 am' }} bottom={{ title: 'Treatment on us', text: 'Two more appointments to go', bar: 72 }}
        screen={{ label: 'A salon client’s vault: 2 appointments to a free treatment', view: <VaultScreen kicker="Studio Fern" title="+650 gold" levels={[75]} line="3,600 of 5,000 gold" sub="2 more appointments to go" action="Book again" eager /> }} />
      <GlassStack title={'Three moments\nworth rewarding'} text="Small thank-yous that suit a chair and a mirror." shape="glass-ring" tint="blush" cards={[
        { title: 'Rebook at the desk', text: 'Extra gold for choosing the next date before the coat goes on.', art: <Shape name="disc-spiral" sizes="260px" /> },
        { title: 'Bring a friend', text: 'When two people arrive together, both ingots get a little fuller.', art: <Shape name="ingot-trio" sizes="260px" /> },
        { title: 'Birthday week', text: 'A private offer that lands a few days early, while there is time to book.', art: <Shape name="reward-box" sizes="260px" /> }]} />
      <FillLine title={'Eight appointments\nto a treatment'} text="An example for a studio. You set the numbers." unit="Example: every appointment adds gold, and the eighth fills the ingot" marks={[
        { name: 'Second visit', text: 'A sample to take home' }, { name: 'Fourth visit', text: 'A conditioning mask or a brow tidy' }, { name: 'Sixth visit', text: 'First choice of Saturday slots' }, { name: 'Eighth visit', text: 'The treatment is yours' }]} />
      <Sum title={'If more clients\nrebooked'} start={{ customers: 14, spend: 48, days: 24, share: 8 }} />
    </>
  ),
  faqTitle: 'Asked by\nsalon owners',
  faq: [
    { q: 'Can I reward appointments and not products?', a: 'Yes, you decide what earns gold. Some salons give it for treatments only, others add a smaller amount for products taken home. Your team approves each request, so the person at the desk can see what the client had done and check that the amount matches before pressing Approve.' },
    { q: 'Does it replace my booking system?', a: 'No, keep the diary you already use. Moz Rewards looks after the reason to come back and not the appointment itself. When a client rebooks at the desk, your team can approve extra gold there and then, and the booking goes into your usual system in the usual way.' },
    { q: 'What if clients see different stylists?', a: 'The gold belongs to the client and the shop, not to one chair. A client can see one person in spring and another in summer, and the same ingot keeps filling. Each member of your team has their own sign-in, so you can see who approved which request if you ever need to.' },
    { q: 'Is it suitable for a studio with one person?', a: 'Yes, one person can run it from a phone. You approve requests between clients, set a birthday offer once and leave it running. There is no need for a tablet or a reception desk. The tag can sit by the mirror, where the client has a moment while the colour develops.' }],
  closing: { title: 'Pencil us in', text: 'Between two appointments is long enough for a demo.' },
};

const Floor = ({ on, names }: { on: number; names: string[] }) => <div className="floor">{names.map((n, i) => <div key={n} className={i === on ? 'is-on' : undefined}>{n}</div>)}</div>;
const rooms = ['Front desk', 'Bar', 'Spa'];
const hotels: Trade = {
  body: (
    <>
      <TradeOpening page={getPage('/for/hotels')} stage={['#fffdf6', '#e6cf9c']} object={{ name: 'ind-hotel', l: 800, t: 130, w: 570 }} top={{ title: 'Checked in', text: 'Gold from the first night' }} bottom={{ title: 'Spa, 3 pm', text: 'Added to the same ingot', bar: 66 }}
        screen={{ label: 'A guest’s vault: one ingot for the whole hotel', view: <VaultScreen kicker="The Harbour House" title="+1,200 gold" levels={[50]} line="3,300 of 6,000 gold" sub="Next: late checkout" action="See rewards" eager /> }} />
      <Exploded title={'One stay,\nthree counters'} text="A guest meets your hotel at more than one desk. The gold goes to one place." shape="floor" layers={[
        { name: 'Front desk', text: 'The guest joins at check-in, while the key is being cut.', art: <Floor on={0} names={rooms} /> },
        { name: 'Bar', text: 'A tag by the taps. Drinks add to the same ingot as the room.', art: <Floor on={1} names={rooms} /> },
        { name: 'Spa', text: 'Treatments count too, approved by the spa’s own team.', art: <Floor on={2} names={rooms} /> }]} />
      <Facts title={'Who earns what,\nand where'} text="An example for a small hotel. Every line is yours to change." head={['Counter', 'What earns gold', 'Who approves', 'A reward that fits']} rows={[
        ['Front desk', 'Nights booked with you directly', 'Reception', 'Late checkout'], ['Restaurant', 'Breakfast, lunch and dinner', 'The floor team', 'Dessert for the table'],
        ['Bar', 'Drinks and bar snacks', 'Bar staff', 'A welcome drink next time'], ['Spa', 'Treatments and day visits', 'Spa desk', 'Thirty extra minutes']]} />
      <Sum title={'If more guests\nbooked again'} start={{ customers: 18, spend: 95, days: 30, share: 3 }} />
    </>
  ),
  faqTitle: 'Asked by\nhoteliers',
  faq: [
    { q: 'Can several counters share one programme?', a: 'Yes, the front desk, the bar, the restaurant and the spa can all add to the same ingot. Each has its own tag and its own staff sign-ins, so you can see which counter approved what. The guest sees one vault for the hotel and does not have to join four times.' },
    { q: 'Can people who are not staying join in?', a: 'Yes, that is often where it helps most. Somebody who comes for lunch or a treatment can collect gold in the same way as a guest upstairs. You can keep some rewards for overnight stays and offer others to neighbours, so both have a reason to choose you again.' },
    { q: 'Does it connect to our booking system?', a: 'Moz Rewards does not need a connection to your booking system to work. The guest asks for points and the team at the desk approves them, using the booking they can already see. If you have a particular system in mind, ask us about it in the demo and we will be direct about what is possible.' },
    { q: 'Is it fair to guests who booked through an agent?', a: 'You choose what earns gold, so that is your decision. Many independent hotels give gold for nights booked directly, and for food, drinks and treatments however the room was booked. Say clearly on your shop page what counts, and reception will not have to explain it at check-in.' }],
  closing: { title: 'We would like\nto check in', text: 'Show us your counters and we will show you the vault.' },
};

export const trades: Record<string, Trade> = { cafes, restaurants, retail, beauty, hotels };
