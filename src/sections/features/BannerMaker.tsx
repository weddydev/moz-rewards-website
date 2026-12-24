'use client';
import { useId, useState } from 'react';
import { Lines } from '@/components/Lines';
import { Phone } from '@/components/Phone';
import { Shape } from '@/components/Shape';

const kinds = [
  { name: 'Happy hour', big: '2× gold', line: 'Tuesday, 2 to 5 pm', shape: 'ribbon', tint: 'honey' },
  { name: 'Daily Drop', big: 'Free pastry', line: 'With any coffee, today only', shape: 'reward-box', tint: 'lilac' },
  { name: 'Shop offer', big: 'Try the new blend', line: 'Extra gold on your first cup', shape: 'ind-cafe', tint: 'mint' },
] as const;

/** PLAY. Pick a template, type a line, and it drops into the phone. Nothing is sent or saved. */
export function BannerMaker() {
  const [kind, setKind] = useState(0), [words, setWords] = useState<string | null>(null);
  const id = useId(), k = kinds[kind], line = words ?? k.line;
  return (
    <section className="maker">
      <div className="maker__words">
        <h2 data-reveal="words"><Lines text={'Make one now'} /></h2>
        <p className="soft">Pick a template and type a line. This is a sample: nothing is sent.</p>
        <fieldset><legend>Template</legend><div className="maker__kinds">{kinds.map((x, i) => <label key={x.name} className={`btn btn-sm ${i === kind ? 'btn-ink' : 'btn-clear'}`}><input type="radio" name={id} checked={i === kind} onChange={() => { setKind(i); setWords(null); }} />{x.name}</label>)}</div></fieldset>
        <div className="field"><label htmlFor={id + 'w'}>Your line</label><input id={id + 'w'} value={line} maxLength={44} onChange={(e) => setWords(e.target.value)} /></div>
        <p className="form__note" aria-live="polite">{44 - line.length} characters left</p>
      </div>
      <div className="maker__stage">
        <Phone label={`Offer in the customer's phone: ${k.big}, ${line}`} width={320} height={660} radius={54} pad={9}>
          <div className="scr-p"><div className="scr-p__sub">Brew &amp; Bloom Café</div><div className="scr-p__title">Today</div>
            <div key={kind} className={`maker__banner is-${k.tint}`}><Shape name={k.shape} sizes="280px" /><span>{k.name}</span><b>{k.big}</b><em>{line || ' '}</em></div>
            <div className="scr-p__card"><div><b>Your ingot</b><span>720 of 1,000 gold</span></div><em>72%</em></div><span className="btn btn-gold">Collect points</span></div>
        </Phone>
      </div>
    </section>
  );
}
