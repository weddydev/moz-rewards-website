import { Bloom } from '@/components/Bloom';
import { At, Opening, Tag } from '@/components/Opening';
import { Phone } from '@/components/Phone';
import { Shape } from '@/components/Shape';
import { getPage } from '@/content/pages';
import { MilestoneScreen } from '@/screens/MilestoneScreen';
import { Compare } from '../shared/Compare';
import { FillLine } from '../shared/FillLine';
import { GlassStack } from '../shared/GlassStack';

export function GoldVault() {
  const page = getPage('/features/gold-vault');
  return (
    <>
      <Opening page={page} title={'The stamp card,\nmade of gold'} background="linear-gradient(150deg, #fffdf7, #fbefd0 60%, #f6d88c)" top={92} size={58} width={440} textWidth={330} view={[250, 0, 1080, 880]} className="vault-open">
        <At l={1010} t={96} w={330} h={330} z={1} speed={0.92} className="ring-card wide-only"><div className="ring-card__ring"><span>72%</span></div><b>Close to reward</b><span>One more visit fills the ingot</span></At>
        <div data-turn=""><At l={226} t={-40} w={1080} h={1080} z={2} r={14}><Bloom eager className="opening__bloom" /></At></div>
        <At l={548} t={96} z={3} r={9}><Phone label="Gold Vault: ingot 3 of 5, 720 of 1,000 gold" width={356} height={752} radius={57} pad={9}><MilestoneScreen sub={false} /></Phone></At>
        <Tag l={116} t={430} w={300} title="Reward unlocked" text="Free coffee & cake" z={4} phone={[8, 196]} className="is-code"><strong>7KQ 2MX</strong><i className="tag__bar"><i style={{ width: '70%' }} /></i></Tag>
        <Tag l={1010} t={560} w={300} h={190} title="Visits this week" z={4} order={1} speed={1.1} phone={false}>
          <svg viewBox="0 0 256 110" fill="none" className="tag__chart"><path d="M4 92C40 88 50 52 86 60S130 96 160 58 214 26 252 14" stroke="var(--color-gold-deep)" strokeWidth="3" strokeLinecap="round" /><circle cx="160" cy="58" r="6" fill="#fff" stroke="var(--color-gold-deep)" strokeWidth="3" /></svg>
        </Tag>
      </Opening>
      <FillLine title={'Four marks\non the way to full'} unit="An example shop: 1,000 gold fills one ingot" marks={[
        { name: 'A small thank you', text: 'The shop’s first reward, early enough to notice' }, { name: 'Halfway', text: 'A pastry, a sample or an upgrade' },
        { name: 'Nearly there', text: 'The next visit starts to matter' }, { name: 'Full ingot', text: 'The main reward, claimed with a code' }]} />
      <Compare title={'Paper card,\nor Gold Vault'} left="Paper stamp card" right="Gold Vault" rows={[
        { name: 'Where it lives', left: 'In a wallet, a coat or the wash', right: 'With the customer’s phone number' },
        { name: 'Who adds to it', left: 'Whoever holds the stamp', right: 'Your staff, one approval at a time' },
        { name: 'What it shows', left: 'Boxes to fill', right: 'Gold rising towards the next reward' },
        { name: 'If it is lost', left: 'The customer starts again', right: 'The gold is still in the vault' },
        { name: 'What you learn', left: 'Nothing', right: 'Who comes back, and how often' }]} />
      <GlassStack title="More to look forward to" text="Three extras a shop can switch on." shape="nested-shell" tint="lilac" cards={[
        { title: 'Streaks', text: 'Visit again within the time you set and the streak continues.', art: <Shape name="balanced-bars" sizes="260px" /> },
        { title: 'Mystery rewards', text: 'A closed box now and then. You choose what can be inside.', art: <Shape name="reward-box" sizes="260px" /> },
        { title: 'Tiers', text: 'Regulars move up a level, with better rewards at each one.', art: <Shape name="ingot-trio" sizes="260px" /> }]} />
    </>
  );
}
