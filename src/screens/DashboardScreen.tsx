import type { ReactNode } from 'react';
import { requests } from './CounterScreen';

const menu = ['Requests', 'Offers', 'Customers', 'Feedback', 'Staff'] as const;

/** Tablet dashboard: side menu and one view */
export function DashboardFrame({ on = 'Requests', title, children, wide }: { on?: (typeof menu)[number]; title?: string; children: ReactNode; wide?: boolean }) {
  return (
    <div className="scr-dash">
      <div className={`scr-dash__menu${wide ? ' is-wide' : ''}`}>
        <div className="scr-dash__logo"><i className="logo__glyph" />Moz</div>
        {menu.map((m) => <span key={m} className={m === on ? 'is-on' : ''}>{m}</span>)}
      </div>
      <div className="scr-dash__view"><div className="scr-dash__title">{title ?? on}</div>{children}</div>
    </div>
  );
}

export function RequestsScreen({ wide }: { wide?: boolean }) {
  return (
    <DashboardFrame wide={wide}>
      {requests.map((r, i) => (
        <div key={r.id} className={`scr-dash__row${i ? '' : ' is-first'}`}>
          <div><div className="scr-dash__name">{r.name}</div><div className="scr-dash__meta">{r.id} · {r.when}</div></div>
          <b>{r.spend}</b>
          <span className={`btn btn-${i ? 'clear' : 'gold'}`}>Approve</span>
        </div>
      ))}
    </DashboardFrame>
  );
}
