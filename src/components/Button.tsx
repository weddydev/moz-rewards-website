import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';

type Props = { href: string; kind?: 'gold' | 'ink' | 'clear'; small?: boolean; dot?: boolean; className?: string; style?: CSSProperties; children: ReactNode; /** Shorter label on phones */ short?: string };

/** A link that looks like a glass button. The label rolls up on hover while an identical one follows it. */
export function Button({ href, kind = 'gold', small, dot, className = '', style, children, short }: Props) {
  const label = short ? <><span className="wide-only">{children}</span><span className="compact-only">{short}</span></> : children;
  const inside = (
    <>
      {dot && <i className="btn__dot" aria-hidden />}
      <span className="btn__roll"><span>{label}</span><span aria-hidden>{label}</span></span>
    </>
  );
  const cls = `btn btn-${kind}${small ? ' btn-sm' : ''} ${className}`;
  return href.startsWith('/') ? <Link href={href} className={cls} style={style}>{inside}</Link> : <a href={href} className={cls} style={style}>{inside}</a>;
}
