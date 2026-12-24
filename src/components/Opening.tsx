import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import type { ShapeName } from '@/content/shapes';
import type { Page } from '@/content/pages';
import { breadcrumbs, pageGraph } from '@/lib/seo';
import { u, vars } from '@/lib/u';
import { JsonLd } from './JsonLd';
import { Shape } from './Shape';
import { Words } from './Words';

type Props = {
  page: Page;
  /** Heading with "\n" where the approved picture breaks the line. Falls back to the page's own heading */
  title?: string; text?: string; background: string;
  align?: 'left' | 'centre'; top: number; size?: number; width?: number; textWidth?: number;
  /** The part of the 1440 × 900 picture that phones show under the words: left, top, width, height */
  view: [number, number, number, number];
  /** Breadcrumb group shown top left, only where the approved picture has one */
  group?: { name: string; href?: string };
  pills?: ReactNode; className?: string; children: ReactNode;
};

/** The first window of a page: words over a 1440 × 900 stage whose parts keep the approved positions at every size. */
export function Opening({ page, title = page.h1, text = page.intro, background, align = 'left', top, size = 66, width = 520, textWidth, view, group, pills, className = '', children }: Props) {
  const [x, y, w, h] = view;
  return (
    <section className={`opening is-${align} ${className}`} data-scene="opening" data-tilt="" style={{ background, ...vars({ '--ox': x, '--oy': y, '--ow': w, '--oh': h, '--ot': top, '--fs': size, '--cw': width, '--tw': textWidth ?? width }) }}>
      <JsonLd data={pageGraph(page)} />
      <nav aria-label="Breadcrumb" className={group ? 'opening__crumb' : 'sr-only'}>
        {group ? <>{group.href ? <Link href={group.href}>{group.name}</Link> : <span>{group.name}</span>}<i aria-hidden>/</i><span aria-current="page">{page.name}</span></>
          : breadcrumbs(page).map((p) => p === page ? <span key={p.path} aria-current="page">{p.name}</span> : <Link key={p.path} href={p.path}>{p.name}</Link>)}
      </nav>
      <div className="opening__copy">
        <h1><Words text={title} className="hero-word" /></h1>
        <p className="soft hero-late">{text}</p>
        {pills && <div className="opening__pills hero-late">{pills}</div>}
      </div>
      <div className="opening__canvas"><div className="opening__plane">{children}</div></div>
    </section>
  );
}

/** Something at a fixed place on the stage, in design pixels */
export function At({ l, t, w, h, z, r, className = '', style, speed, children }: { l: number; t: number; w?: number; h?: number; z?: number; r?: number; className?: string; style?: CSSProperties; speed?: number; children?: ReactNode }) {
  return <div className={`at ${className}`} data-speed={speed} style={{ left: u(l), top: u(t), ...(w ? { width: u(w) } : {}), ...(h ? { height: u(h) } : {}), zIndex: z, ...(r ? { rotate: `${r}deg` } : {}), ...style }}>{children}</div>;
}

/** A shape from the library on the stage. The first one is the page's largest picture, so it loads first */
export function Prop({ name, l, t, w, z, r, flip, shadow, speed, wait, className = '' }: { name: ShapeName; l: number; t: number; w: number; z?: number; r?: number; flip?: boolean; shadow?: string; speed?: number; wait?: boolean; className?: string }) {
  return (
    <At l={l} t={t} w={w} z={z} r={r} speed={speed} className={`prop ${className}`} style={flip ? { scale: '-1 1' } : undefined}>
      <Shape name={name} eager={!wait} sizes={`(max-width: 899px) ${Math.min(100, Math.round(w / 8))}vw, ${Math.round((w / 1440) * 100)}vw`} style={shadow ? { filter: `drop-shadow(${shadow})` } : undefined} />
    </At>
  );
}

/** Small glass card. "phone" gives its place on phones, in 390 px terms, or false to leave it out there */
export function Tag({ l, t, w, h, z = 6, r, title, text, bar, phone, speed = 1.06, order = 0, className = '', children }: { l: number; t: number; w?: number; h?: number; z?: number; r?: number; title?: ReactNode; text?: ReactNode; bar?: number; phone?: [number, number] | false; speed?: number; order?: number; className?: string; children?: ReactNode }) {
  return (
    <At l={l} t={t} w={w} h={h} z={z} r={r} speed={speed} className={`tag${phone === false ? ' wide-only' : ''}${phone ? ' has-phone' : ''} ${className}`} style={phone ? vars({ '--tl': phone[0], '--tt': phone[1] }) : undefined}>
      <div className="glass tag__card" style={vars({ '--o': order })}>
        {title && <b>{title}</b>}{text && <span>{text}</span>}{children}
        {bar !== undefined && <i className="tag__bar"><i style={{ width: `${bar}%` }} /></i>}
      </div>
    </At>
  );
}
