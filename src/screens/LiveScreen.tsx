const Request = ({ name, id, spend, gold, n }: { name: string; id: string; spend: string; gold: string; n: number }) => (
  <div className="scr-counter__card is-live" data-live={n}>
    <div className="scr-counter__row"><span>{name}</span><span>{spend}</span></div>
    <div className="scr-counter__meta">{id} · just now</div>
    <div className="scr-live__done" data-live={n + 1}><i>✓</i>Approved, {gold}</div>
  </div>
);

/** H8: two requests arrive and are approved */
export function LiveScreen() {
  return (
    <div className="scr-counter scr-live">
      <div className="scr-counter__title">At the counter</div>
      <div className="scr-counter__tabs"><span>Today</span><span>Offers</span><span>Rewards</span></div>
      <Request name="Aisha Khan" id="K7Q-42M" spend="£8.40" gold="+80 gold" n={0} />
      <Request name="Sam Lee" id="Q4M-7HP" spend="£12.00" gold="+120 gold" n={4} />
    </div>
  );
}
