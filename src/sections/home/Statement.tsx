import { Shape } from '@/components/Shape';
import { statement } from '@/content/home';

/** H4. Letters fill as the visitor scrolls and two small pictures open inside the sentence. */
export function Statement() {
  const [one, two, three] = statement;
  return (
    <section className="statement" data-scene="statement">
      <div className="statement__stage">
        <Shape name="dunes" sizes="120vw" className="statement__dunes" />
        <h2 data-statement>
          <span><span>{one[0]}</span>{' '}<span>{one[1]} <i data-inline-photo data-at="0.2" className="is-honey" aria-hidden><Shape name="ind-cafe" sizes="90px" /></i></span></span>{' '}
          <span data-tint><span><i data-inline-photo data-at="0.46" className="is-lilac" aria-hidden><Shape name="reward-box" sizes="60px" /></i> {two[0]}</span>{' '}<span>{two[1]}</span></span>{' '}
          <span><span>{three[0]}</span>{' '}<span>{three[1]}</span></span>
        </h2>
      </div>
    </section>
  );
}
