/** Both buttons are the same element with the same look, for every rating. They must never differ. */
export function RateScreen({ n = 5 }: { n?: number }) {
  return (
    <div className="scr-rate">
      <div className="scr-rate__title">Rate your visit</div>
      <div className="scr-rate__stars">{'★'.repeat(n)}<i>{'★'.repeat(5 - n)}</i></div>
      <div className="scr-rate__chips"><span>Friendly staff</span><span>Great coffee</span><span>Cosy space</span></div>
      {['Post on Google', 'Send to the shop privately'].map((t) => <span key={t} className="btn btn-ink">{t}</span>)}
    </div>
  );
}
