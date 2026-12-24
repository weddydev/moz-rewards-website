import { Shape } from '@/components/Shape';

/** What a customer sees after tapping the tag: the shop's own page */
export function ShopScreen() {
  return (
    <div className="scr-shop">
      <div className="scr-shop__cover"><Shape name="ind-cafe" sizes="260px" /></div>
      <div className="scr-shop__name">Brew &amp; Bloom Café</div>
      <div className="scr-shop__place">Camden</div>
      <div className="scr-shop__chips"><span>2× gold until 5 pm</span><span>1 reward ready</span></div>
      <span className="btn btn-gold">Collect points</span>
      <div className="scr-shop__reward"><Shape name="reward-box" sizes="80px" /><div>Free coffee &amp; cake<div>1,000 gold</div></div></div>
    </div>
  );
}
