import { Shape } from '@/components/Shape';
import { DashboardFrame, RequestsScreen } from './DashboardScreen';

const Offers = () => (
  <DashboardFrame on="Offers">
    <div className="scr-offer"><Shape name="ribbon" sizes="200px" /><div><span>Happy hour</span><b>2× gold</b><span>Tuesday, 2 to 5 pm</span></div></div>
    {[['Free pastry with any coffee', 'Daily Drop', 'Live'], ['Birthday treat', 'Private offer', 'Live'], ['Rainy day double', 'Shop offer', 'Draft']].map(([t, k, s]) => (
      <div key={t} className="scr-dash__row"><div><div className="scr-dash__name">{t}</div><div className="scr-dash__meta">{k}</div></div><span className={`scr-tag${s === 'Live' ? ' is-live' : ''}`}>{s}</span></div>
    ))}
  </DashboardFrame>
);
const Customers = () => (
  <DashboardFrame on="Customers">
    <div className="scr-two"><div><span>Came back this month</span><b>148</b></div><div><span>New faces</span><b>37</b></div></div>
    <div className="scr-chart"><span>Visits this week</span><svg viewBox="0 0 400 150" fill="none"><path d="M4 128C50 120 66 74 118 82S180 136 226 82 320 40 396 18" stroke="var(--color-gold-deep)" strokeWidth="4" strokeLinecap="round" /><circle cx="226" cy="82" r="8" fill="#fff" stroke="var(--color-gold-deep)" strokeWidth="4" /></svg><div>{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => <span key={d}>{d}</span>)}</div></div>
  </DashboardFrame>
);
const Feedback = () => (
  <DashboardFrame on="Feedback">
    {[['Loved the new menu', 'Maya Roy', 5], ['A little slow at lunch today', 'Tom Hale', 3], ['Such friendly staff', 'Zoe Lin', 5], ['Could you open earlier?', 'Sam Lee', 4]].map(([t, n, s]) => (
      <div key={t as string} className="scr-dash__row"><div><div className="scr-dash__name">{t}</div><div className="scr-dash__meta">{n} · sent privately</div></div><span className="scr-stars">{'★'.repeat(s as number)}<i>{'★'.repeat(5 - (s as number))}</i></span></div>
    ))}
  </DashboardFrame>
);
/** A drawn pattern, not a working code */
const Code = () => <svg viewBox="0 0 9 9" shapeRendering="crispEdges"><path fill="currentColor" d="M0 0h3v3H0zM6 0h3v3H6zM0 6h3v3H0zM4 0h1v1H4zM4 2h1v2H4zM3 4h1v1H3zM0 4h2v1H0zM5 4h2v1H5zM8 4h1v2H8zM4 5h1v2H4zM6 6h1v1H6zM8 7h1v2H8zM5 8h2v1H5zM4 8h.5v1H4z" /><path fill="#fff" d="M1 1h1v1H1zM7 1h1v1H7zM1 7h1v1H1z" /></svg>;
const Kit = () => (
  <DashboardFrame on="Customers" title="Your counter kit">
    <div className="scr-kit"><div><Code /><b>Counter poster</b><span>Scan to join</span></div><div><Shape name="tap-base" sizes="200px" /><b>NFC tag</b><span>Tap to join</span></div></div>
    <div className="scr-dash__row"><div><div className="scr-dash__name">Table tent</div><div className="scr-dash__meta">Same page, any camera</div></div><span className="scr-tag is-live">Ready</span></div>
  </DashboardFrame>
);

export const views = { requests: <RequestsScreen />, offers: <Offers />, customers: <Customers />, feedback: <Feedback />, kit: <Kit /> };
