import { Bracket } from '@/components/Bracket';
import { why } from '@/content/home';
import { views } from '@/screens/DashboardViews';
import { WhyList } from './WhyList';

/** H9 */
export function Why() {
  return (
    <section className="why" data-scene="why">
      <h2 data-reveal="words">{why.title}</h2>
      <div className="why__wrap">
        <Bracket className="why__bracket is-a" /><Bracket className="why__bracket is-b" turn={180} />
        <WhyList rows={why.rows} screens={why.rows.map((r) => views[r.screen])} />
      </div>
      <p className="why__line soft" data-reveal="lines">{why.line}</p>
    </section>
  );
}
