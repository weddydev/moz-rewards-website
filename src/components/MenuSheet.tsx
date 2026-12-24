'use client';
import Link from 'next/link';
import { useRef } from 'react';
import { bookDemo, getStarted, logIn, productLinks, solutionLinks } from '@/content/nav';
import { Logo } from './Logo';

const main = [{ href: '/features', name: 'Product' }, { href: '/how-it-works', name: 'How it works' }, { href: '/pricing', name: 'Pricing' }, { href: '/blog', name: 'Blog' }, { href: '/contact', name: 'Contact' }];

/** Full-screen menu for small screens. The browser's own popover opens it, traps Escape and works without JavaScript. */
export function MenuSheet() {
  const sheet = useRef<HTMLDivElement>(null);
  const close = () => sheet.current?.hidePopover();
  return (
    <>
      <button type="button" className="btn btn-clear menu-button" popoverTarget="menu" aria-label="Open menu"><i aria-hidden /></button>
      <div ref={sheet} id="menu" popover="auto" className="menu-sheet" aria-label="Menu" role="dialog">
        <div className="menu-sheet__top"><Link href="/" prefetch={false} onClick={close}><Logo /></Link><button type="button" className="btn btn-clear btn-sm" popoverTarget="menu" popoverTargetAction="hide">Close</button></div>
        <ul className="menu-sheet__main">{main.map((l, i) => <li key={l.href} style={{ transitionDelay: `${i * 0.1}s` }}><Link href={l.href} onClick={close}>{l.name}</Link></li>)}</ul>
        <div className="menu-sheet__more">
          {[{ name: 'Features', links: productLinks.slice(1, 7) }, { name: 'Solutions', links: solutionLinks }].map((g) => (
            <div key={g.name}><p>{g.name}</p><ul>{g.links.map((l) => <li key={l.href}><Link href={l.href} onClick={close}>{l.name}</Link></li>)}</ul></div>
          ))}
        </div>
        <div className="menu-sheet__end">
          <Link href={bookDemo.href} onClick={close} className="btn btn-gold">{bookDemo.name}</Link>
          <a href={getStarted.href} className="btn btn-ink">{getStarted.name}</a>
          <a href={logIn.href}>{logIn.name}</a>
        </div>
      </div>
    </>
  );
}
