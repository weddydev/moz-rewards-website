import type { ReactNode } from 'react';
import { Shape } from '@/components/Shape';
import type { ShapeName } from '@/content/shapes';

/** Small app screens for the sticky stories. Sizes follow the phone they sit in. */
export function Scr({ title, sub, tint = 'plain', children }: { title: string; sub?: string; tint?: 'plain' | 'gold' | 'lilac' | 'mint'; children: ReactNode }) {
  return <div className={`scr-p is-t-${tint}`}><div className="scr-p__sub">{sub ?? 'Brew & Bloom Café'}</div><div className="scr-p__title">{title}</div>{children}</div>;
}
export const Btn = ({ children, kind = 'gold' }: { children: ReactNode; kind?: 'gold' | 'ink' | 'clear' }) => <span className={`btn btn-${kind}`}>{children}</span>;
export const Card = ({ title, text, end }: { title: string; text: string; end?: ReactNode }) => <div className="scr-p__card"><div><b>{title}</b><span>{text}</span></div>{end && <em>{end}</em>}</div>;
export const Pic = ({ name, tint = 'honey' }: { name: ShapeName; tint?: string }) => <div className={`scr-p__pic is-${tint}`}><Shape name={name} sizes="300px" /></div>;
export const Boxes = ({ text }: { text: string }) => <div className="scr-p__boxes">{[...text].map((c, i) => <i key={i}>{c}</i>)}</div>;
export const Input = ({ children }: { children: ReactNode }) => <div className="scr-p__input">{children}</div>;
export const Stars = ({ n = 5 }: { n?: number }) => <div className="scr-p__stars">{'★'.repeat(n)}<i>{'★'.repeat(5 - n)}</i></div>;
export const Chips = ({ list, on = 0 }: { list: string[]; on?: number }) => <div className="scr-p__chips">{list.map((c, i) => <i key={c} className={i === on ? 'is-on' : undefined}>{c}</i>)}</div>;
