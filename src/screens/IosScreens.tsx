const Share = ({ on }: { on?: boolean }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={on ? 'is-on' : undefined}><path d="M12 15V3M8 6.500 12 2.500l4 4M7 10H5.500v11h13V10H17" /></svg>;
const Line = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>;
const plus = 'M4 4h16v16H4zM12 8v8M8 12h8', book = 'M4 5c3-1 5-1 8 1 3-2 5-2 8-1v14c-3-1-5-1-8 1-3-2-5-2-8-1zM12 6v14';

/** Safari, drawn in general terms: press Share */
export const PressShare = () => <div className="scr-ios"><div className="scr-ios__bar"><Line d="M15 5 8 12l7 7" /><Line d="M9 5l7 7-7 7" /><Share on /><Line d={book} /><Line d="M4 4h11v11H4zM9 9h11v11H9z" /></div></div>;
export const PressAdd = () => <div className="scr-ios"><div className="scr-ios__sheet"><div>Copy<Line d="M4 4h11v11H4zM9 9h11v11H9z" /></div><div>Add Bookmark<Line d={book} /></div><div className="is-pick">Add to Home Screen<Line d={plus} /></div></div></div>;
export const Confirm = () => <div className="scr-ios"><div className="scr-ios__sheet"><div className="scr-ios__top"><span>Cancel</span><b>Add</b></div><div className="scr-ios__icon"><i><span className="logo-mark" /></i>Moz Rewards</div></div></div>;
