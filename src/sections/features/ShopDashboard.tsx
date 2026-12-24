import { Button } from '@/components/Button';
import { At, Opening, Prop, Tag } from '@/components/Opening';
import { Tablet } from '@/components/Phone';
import { bookDemo } from '@/content/nav';
import { getPage } from '@/content/pages';
import { RequestsScreen } from '@/screens/DashboardScreen';
import { Bento } from '../shared/Bento';
import { Exploded } from '../shared/Exploded';
import { Facts } from '../shared/Facts';

const Row = ({ a, b, c }: { a: string; b?: string; c: string }) => <div className="piece__row"><div><b>{a}</b>{b && <span>{b}</span>}</div><b>{c}</b></div>;

export function ShopDashboard() {
  return (
    <>
      <Opening page={getPage('/features/shop-dashboard')} align="centre" top={116} size={62} background="linear-gradient(180deg, #fffefb, #f1edff 60%, #fbe9bc)" view={[320, 350, 800, 550]} pills={<Button href={bookDemo.href}>{bookDemo.name}</Button>}>
        <Prop name="glass-panels" l={690} t={280} w={660} speed={0.95} /><Prop name="glass-panels" l={50} t={340} w={560} flip speed={0.95} />
        <At l={350} t={366} z={4} className="lying"><Tablet label="Shop dashboard: five requests waiting for approval" width={740} height={610}><RequestsScreen wide /></Tablet></At>
        <Tag l={130} t={520} w={262} phone={false} className="is-count"><span>Came back, last 30 days</span><strong>148</strong><svg viewBox="0 0 218 54" fill="none"><path d="M3 46C40 42 52 22 88 28S140 40 162 20 198 10 215 6" stroke="var(--color-gold-deep)" strokeWidth="3" strokeLinecap="round" /></svg></Tag>
        <Tag l={1060} t={470} w={262} title="Above Leo’s limit" text="Waiting for the owner to approve" order={1} phone={false}><i className="btn btn-ink btn-sm">Review</i></Tag>
      </Opening>
      <Exploded title={'One tablet,\nfour jobs'} text="Take it apart and each layer is something you would otherwise do on paper." layers={[
        { name: 'Requests', text: 'Who is asking. Enter the amount, then approve or reject.', art: <div className="layer is-tinted is-honey"><b>Requests</b><div><Row a="Aisha Khan" b="just now" c="£8.40" /><Row a="Sam Lee" b="2 min ago" c="£12.00" /><Row a="Maya Roy" b="4 min ago" c="£6.20" /></div></div> },
        { name: 'Limits', text: 'What each person can give, and what waits for the owner.', art: <div className="layer is-tinted is-lilac"><b>Limits</b><div><Row a="Nadia" b="One award" c="1,000 gold" /><Row a="Leo" b="One award" c="500 gold" /><Row a="Anything above" c="Owner" /></div></div> },
        { name: 'Customers', text: 'Regulars, new faces and people you have not seen lately.', art: <div className="layer is-tinted is-mint"><b>Customers</b><div><Row a="Zoe Lin" b="Every weekday" c="840" /><Row a="Tom Hale" b="Twice this week" c="310" /><Row a="New this week" c="9" /></div></div> },
        { name: 'Staff', text: 'Each person has their own sign-in and their own permissions.', art: <div className="layer"><b>Staff</b><div><Row a="Nadia" b="Manager" c="On" /><Row a="Leo" b="Counter" c="On" /><Row a="Priya" b="Counter" c="Off" /></div></div> }]} />
      <Bento title={'Numbers an owner\nactually looks at'} text="The figures here are examples." tiles={[
        { title: 'Who came back', text: 'How many visitors returned in the last 7, 30 or 90 days.', span: 5, tint: 'honey', art: <div className="glass piece"><span>Last 30 days</span><span className="piece__big">148</span></div> },
        { title: 'Your quiet days', text: 'See the visits for each day, then put a happy hour on the slow one.', span: 7, tint: 'lilac', art: <div className="glass piece is-bars"><div>{[52, 26, 38, 58, 84, 96, 70].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div><span>Monday to Sunday</span></div> },
        { title: 'Gold issued today', text: 'By everyone at the counter.', span: 4, tint: 'mint', art: <div className="glass piece"><span>Today</span><span className="piece__big">1,240</span></div> },
        { title: 'Rewards claimed', text: 'What people choose when their ingot is full.', span: 4, tint: 'blush', art: <div className="glass piece"><Row a="Free coffee & cake" c="18" /><Row a="Free pastry" c="11" /></div> },
        { title: 'What people say', text: 'Private feedback, newest first.', span: 4, tint: 'pearl', art: <div className="glass piece"><b>“Such friendly staff”</b><span>Zoe Lin, today</span></div> }]} />
      <Facts title="Who can do what" text="Three roles. You choose who has which." head={['', 'Owner', 'Manager', 'Staff']} rows={[
        ['Approve requests', 'Yes', 'Yes', 'Yes, up to their limit'], ['Create offers', 'Yes', 'Yes', 'No'], ['Change limits', 'Yes', 'No', 'No'], ['Read feedback', 'Yes', 'Yes', 'No'], ['Add and remove staff', 'Yes', 'No', 'No']]} />
    </>
  );
}
