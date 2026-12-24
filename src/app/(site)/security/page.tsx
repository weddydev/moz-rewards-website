import { Button } from '@/components/Button';
import { Opening, Prop, Tag } from '@/components/Opening';
import { PageEnd } from '@/components/Page';
import { Shape } from '@/components/Shape';
import { bookDemo } from '@/content/nav';
import { pageFaq } from '@/content/page-faq';
import { getPage } from '@/content/pages';
import { pageMetadata } from '@/lib/seo';
import { Scramble } from '@/sections/company/Scramble';
import { Facts } from '@/sections/shared/Facts';
import { GlassStack } from '@/sections/shared/GlassStack';

const page = getPage('/security');
export const metadata = pageMetadata(page);

export default function SecurityPage() {
  return (
    <>
      <main>
        <Opening page={page} title={'Kept safe,\nlayer by layer'} background="radial-gradient(52.8vw 71svh at 72% 52%, #fff0c9, transparent 72%), linear-gradient(160deg, #fffefb, #eef8f3)" top={260} view={[600, 90, 820, 760]} pills={<Button href={bookDemo.href}>{bookDemo.name}</Button>}>
          <div className="shells" data-close=""><Prop name="nested-shell" l={680} t={120} w={700} shadow="0 60px 50px rgb(94 60 4 / .3)" /></div>
          <Tag l={640} t={220} title="Two-step sign-in" className="is-chip" phone={[8, 30]} /><Tag l={1190} t={170} title="Encrypted" order={1} className="is-chip" phone={[290, 14]} />
          <Tag l={600} t={640} title="Every award approved" order={2} className="is-chip" phone={[6, 270]} /><Tag l={1180} t={700} title="Daily backups" order={3} className="is-chip" phone={[268, 304]} />
        </Opening>
        <GlassStack title={'Four layers,\neach with a job'} shape="nested-shell" tint="mint" cards={[
          { title: 'Sign-in', text: 'Google or a link sent by email, with no password. Owners and staff add a second step.', art: <Shape name="ind-hotel" sizes="260px" /> },
          { title: 'Approvals', text: 'No gold is added until a member of staff has looked and said yes.', art: <Shape name="tap-base" sizes="260px" /> },
          { title: 'Limits', text: 'A ceiling for each member of staff. An award above it waits for the owner.', art: <Shape name="glass-panels" sizes="260px" /> },
          { title: 'Backups', text: 'A copy is made every day, so a bad afternoon does not become a lost year.', art: <Shape name="ingot-trio" sizes="260px" /> }]} />
        <Scramble />
        <Facts title={'Who controls\nwhich data'} text="In plain words. The privacy policy has the full version." head={['Data', 'Who decides how it is used', 'Who can see it']} rows={[
          ['The customer’s email address', 'Moz Rewards, to run the account', 'The customer and Moz Rewards'], ['The customer’s mobile number', 'Moz Rewards, to run the account', 'The customer, Moz Rewards, and those the shop’s owner allows'], ['Purchases and gold at a shop', 'The shop', 'The customer and that shop'],
          ['Private feedback', 'The shop that received it', 'The shop’s owner and managers'], ['Agreement to receive offers', 'The customer, who can change it at any time', 'The customer and that shop']]} />
        <PageEnd title={'Asked by\ncareful people'} faq={pageFaq.security} />
      </main>
      <PageEnd closing={{ title: 'Ask us the\nawkward question', text: 'Bring your security questions to the demo.' }} />
    </>
  );
}
