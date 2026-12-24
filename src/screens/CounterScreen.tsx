export const requests = [
  { name: 'Aisha Khan', id: 'K7Q-42M', when: 'just now', spend: '£8.40' },
  { name: 'Sam Lee', id: 'Q4M-7HP', when: '2 min ago', spend: '£12.00' },
  { name: 'Maya Roy', id: 'T9C-11D', when: '4 min ago', spend: '£6.20' },
  { name: 'Tom Hale', id: 'B2W-64R', when: '6 min ago', spend: '£9.10' },
  { name: 'Zoe Lin', id: 'M3P-90K', when: '9 min ago', spend: '£4.80' },
];

/** The shop's side of the app on a phone: requests waiting for a yes */
export function CounterScreen() {
  const [first, ...rest] = requests;
  return (
    <div className="scr-counter">
      <div className="scr-counter__title">Requests</div>
      <div className="scr-counter__tabs"><span>Pending 4</span><span>Approved today</span></div>
      <div className="scr-counter__card is-first">
        <div className="scr-counter__row"><span>{first.name}</span><span>{first.spend}</span></div>
        <div className="scr-counter__meta">{first.id} · {first.when}</div>
        <div className="scr-counter__actions"><span className="btn btn-gold" data-approve>Approve +80</span><span className="btn btn-clear">Reject</span></div>
      </div>
      {rest.slice(0, 3).map((r) => (
        <div key={r.id} className="scr-counter__card">
          <div className="scr-counter__row"><span>{r.name}</span><span>{r.spend}</span></div>
          <div className="scr-counter__meta">{r.id} · {r.when}</div>
        </div>
      ))}
    </div>
  );
}
