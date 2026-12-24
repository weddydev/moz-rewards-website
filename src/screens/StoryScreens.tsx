import { Shape } from '@/components/Shape';
import { Words } from '@/components/Words';
import { VaultScreen } from './VaultScreen';

/** Everything the travelling phone shows, stacked. motion/story.ts melts from one layer to the next. */
export function StoryScreens() {
  return (
    <div className="story" data-journey-screens data-screen="splash">
      <div className="story__layer story__logo" data-story="logo"><span className="logo"><i className="logo__glyph" /><span>{[...'Moz Rewards'].map((c, i) => <span key={i} data-letter>{c === ' ' ? '\u00a0' : c}</span>)}</span></span></div>
      <div className="story__layer story__shop" data-story="shop">
        <div className="story__photo is-a" data-photo><Shape name="ind-cafe" sizes="150px" /></div>
        <div className="story__say"><Words text={'Brew & Bloom\nCafé, Camden'} attr="data-w" /></div>
        <div className="story__photo is-b" data-photo><Shape name="reward-box" sizes="150px" /></div>
      </div>
      <div className="story__layer story__ask" data-story="ask">
        <div className="scr-vault__head"><div className="scr-vault__kicker">Brew &amp; Bloom Café</div><div className="scr-vault__title">Request points</div></div>
        <div className="story__amount">Just paid?<span>Ask for your gold</span></div>
        <span className="btn btn-gold" data-ask><span data-ask-label>Request points</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path data-spin d="M12 4a8 8 0 1 1-8 8" /><path data-tick d="m5 12.5 4.5 4.5L19 7.500" /></svg></span>
      </div>
      <div className="story__layer" data-story="gold"><VaultScreen title="+80 gold" levels={[50, 75]} line="720 of 1,000 gold" sub="1 more visit to your reward" action="Request points" /><i className="story__level" data-level /></div>
      <div className="story__layer story__reward" data-story="reward">
        {[0, 1, 2, 3].map((i) => <Shape key={i} name="drop" sizes="40px" data-drop="" className={`story__drop is-${i}`} />)}
        <div className="scr-vault__head"><div className="scr-vault__kicker">Reward unlocked</div><div className="scr-vault__title">Free coffee &amp; cake</div></div>
        <div className="story__card" data-card-lift><Shape name="reward-box" sizes="190px" /></div>
        <div className="scr-vault__line">Show this at the counter<div>Your next ingot starts now</div></div>
        <span className="btn btn-gold">Claim it</span>
      </div>
      <div className="story__layer story__splash" data-story="splash"><span className="logo"><i className="logo__glyph" />Moz Rewards</span></div>
    </div>
  );
}
