import { Button } from '@/components/Button';
import { Phone } from '@/components/Phone';
import { Words } from '@/components/Words';
import { steps } from '@/content/home';
import { getStarted } from '@/content/nav';
import { u, vars } from '@/lib/u';
import { CounterScreen } from '@/screens/CounterScreen';
import { MilestoneScreen } from '@/screens/MilestoneScreen';
import { ShopScreen } from '@/screens/ShopScreen';

const screens = { shop: <ShopScreen />, counter: <CounterScreen />, vault: <MilestoneScreen /> };

/** H5. The stage holds still while its colour, words and phone screen change with the scroll. */
export function Steps() {
  const n = steps.list.length;
  return (
    <section className="steps" data-scene="steps">
      <h2 className="sr-only">{steps.title}</h2>
      <div className="steps__stage" data-stage data-current="0">
        <div className="steps__glow" aria-hidden />
        <Phone className="steps__phone" label="The app at each step: the shop page, a request to approve, and the gold vault" width={404} height={860} radius={64} pad={12} style={vars({ '--island': u(16) })}>
          <div className="steps__track" data-screen-track style={{ height: `${n * 100}%` }}>{steps.list.map((s) => <div key={s.label}>{screens[s.screen]}</div>)}</div>
        </Phone>
        <ol className="steps__panels">
          {steps.list.map((s) => (
            <li key={s.label} className="steps__panel" data-step data-color={s.color}>
              <h3><Words text={s.title} attr="data-w" /></h3>
              <p><Words text={s.text} attr="data-w" /></p>
            </li>
          ))}
        </ol>
        <div className="steps__count" aria-hidden>
          {steps.list.map((s, i) => <div key={s.label}><span>0{i + 1}</span><b>{s.label}<i><i data-bar /></i></b></div>)}
        </div>
        <Button href={getStarted.href} kind="ink" dot className="steps__pill">{getStarted.name}</Button>
        <div className="steps__lip" aria-hidden />
      </div>
    </section>
  );
}
