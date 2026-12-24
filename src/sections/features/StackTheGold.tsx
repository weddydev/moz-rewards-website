import { Button } from '@/components/Button';
import { Opening, Prop, Tag } from '@/components/Opening';
import { getPage } from '@/content/pages';
import { BigNumber } from '../shared/BigNumber';
import { StackGame } from './StackGame';

export function StackTheGold() {
  return (
    <>
      <Opening page={getPage('/features/stack-the-gold')} title={'One tower.\nHow high?'} background="radial-gradient(55.5vw 84svh at 64% 56%, #ffe9b4, transparent 70%), linear-gradient(170deg, #f1edff, #fffefb 60%)" top={250} view={[600, 80, 780, 800]} pills={<Button href="#play">Tap to play</Button>}>
        <Prop name="balanced-bars" l={640} t={92} w={560} shadow="0 50px 40px rgb(94 60 4 / .32)" speed={0.96} />
        <Tag l={1090} t={180} w={250} z={5} className="is-score" phone={[262, 60]}><span>Height</span><strong>9 bars</strong></Tag>
        <Tag l={1110} t={560} w={250} z={5} order={1} className="is-table" phone={[250, 250]}><ol><li>1 &nbsp; Maya &nbsp; 14</li><li>2 &nbsp; Sam &nbsp; 11</li><li>3 &nbsp; You &nbsp; 9</li></ol></Tag>
      </Opening>
      <StackGame />
      <BigNumber line="1 thumb" text="That is all it takes. Drop each bar until one misses, then see whether the person behind you can go higher." shape="drop" size={0.62} cut={60} tint="mint" />
      <section className="one-card"><div className="one-card__stage is-honey"><div className="glass">
        <h2>Free, and just for fun</h2><p>Stack the Gold costs nothing to play, and there is no prize for a high score. A shop can choose to add a small gold bonus for playing. If it does not, the score is only a score.</p>
      </div></div></section>
    </>
  );
}
