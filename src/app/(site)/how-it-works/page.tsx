import { Opening, Prop, Tag } from '@/components/Opening';
import { PageEnd } from '@/components/Page';
import { Shape } from '@/components/Shape';
import { pageFaq } from '@/content/page-faq';
import { getPage } from '@/content/pages';
import { pageMetadata } from '@/lib/seo';
import { Boxes, Btn, Card, Pic, Scr } from '@/screens/PhoneScreens';
import { VaultScreen } from '@/screens/VaultScreen';
import { GlassStack } from '@/sections/shared/GlassStack';
import { Moments } from '@/sections/shared/Moments';
import { Timeline } from '@/sections/shared/Timeline';

const page = getPage('/how-it-works');
export const metadata = pageMetadata(page);

export default function HowItWorksPage() {
  return (
    <>
      <main>
        <Opening page={page} title={'A loop that brings\npeople back'} text={page.intro} align="centre" top={120} size={70} view={[180, 270, 1080, 640]} className="loop-open"
          background="radial-gradient(62.5vw 62svh at 30% 66%, #ffe9b4, transparent 70%), radial-gradient(55.5vw 62svh at 78% 60%, #ede8ff, transparent 70%), #fffefb">
          <Prop name="endless-loop" l={270} t={274} w={900} shadow="0 60px 50px rgb(94 60 4 / .28)" />
          <Tag l={196} t={350} w={196} title="Tap" text="Join at the counter" order={0} phone={[6, 6]} z={5} />
          <Tag l={300} t={716} w={196} title="Buy" text="Ask for points" order={1} phone={[14, 176]} z={5} />
          <Tag l={622} t={636} w={196} title="Collect" text="Watch gold rise" order={2} phone={[140, 118]} z={5} />
          <Tag l={960} t={716} w={196} title="Redeem" text="Show the code" order={3} phone={[258, 176]} z={5} />
          <Tag l={1050} t={350} w={196} title="Return" text="The next ingot waits" order={4} phone={[222, 6]} z={5} />
        </Opening>
        <Moments title={'From the door\nto the reward'} text="Five moments on the customer’s side. None of them needs an app." label="The customer’s phone: join, ask for points, wait for approval, watch the gold, claim the reward" tint="lilac" moments={[
          { title: 'Tap the tag', text: 'The phone touches the tag by the till, or the camera scans the code. Your shop’s own page opens in the browser.', screen: <Scr title="Welcome in" tint="gold"><Pic name="ind-cafe" /><Btn>Join with your number</Btn></Scr> },
          { title: 'Join once', text: 'A phone number, then the short code we send to it. The next visit starts already signed in.', screen: <Scr title="Enter your code" sub="Sent to your phone"><Boxes text="48213" /><Pic name="glass-ring" tint="lilac" /><Btn kind="ink">Continue</Btn></Scr> },
          { title: 'Ask for points', text: 'After paying, the customer types what they spent and sends the request to your counter.', screen: <Scr title="What did you spend?"><div className="scr-p__input">£8.40</div><Pic name="drop" /><Btn>Request points</Btn></Scr> },
          { title: 'Watch the gold rise', text: 'A member of staff approves it. The gold arrives in the vault and the ingot fills a little more.', screen: <VaultScreen title="+80 gold" line="720 of 1,000 gold" sub="1 more visit to your reward" action="Back to the shop" /> },
          { title: 'Claim the reward', text: 'A full ingot opens a reward. The customer shows the code, staff check it, and the next ingot begins.', screen: <Scr title="Reward ready" tint="gold"><Pic name="reward-box" tint="lilac" /><Card title="Free coffee & cake" text="Show this at the counter" /><Boxes text="7KQ2MX" /></Scr> },
        ]} />
        <Timeline title={'And on your side\nof the counter'} text="Five steps from your first message to the first scan." stations={[
          { title: 'You apply', text: 'Tell us about your shop: what you sell, where you are and how many people work the counter.' },
          { title: 'You choose how to pay', text: 'Monthly or lifetime, in your own currency. Your dashboard opens once the payment is done.' },
          { title: 'We set it up with you', text: 'Your shop page, your rewards, your staff and your daily limits, ready before the kit arrives.' },
          { title: 'Your counter kit arrives', text: 'A poster, a table tent and an NFC tag. Stick, stand and place: there is nothing to plug in.' },
          { title: 'The first customer taps', text: 'A request appears on your screen. Press Approve and their first gold is in the vault.' },
        ]} />
        <GlassStack title="What is in the kit" text="Three ways in. All of them open the same page." shape="ripple-rings" tint="honey" cards={[
          { title: 'The poster', text: 'For the window or the wall. The code is large enough to scan from the queue.', art: <Shape name="archway" sizes="260px" /> },
          { title: 'The table tent', text: 'For tables and trays, where people have a minute to look around.', art: <Shape name="glass-panels" sizes="260px" /> },
          { title: 'The NFC tag', text: 'For the till. One touch with a phone and your page is open.', art: <Shape name="tap-base" sizes="260px" /> },
        ]} />
        <PageEnd title={'Asked at\nthe counter'} faq={pageFaq.how} />
      </main>
      <PageEnd closing={{ title: 'Start the loop\nat your counter', text: 'We will walk you through both sides of it.' }} />
    </>
  );
}
