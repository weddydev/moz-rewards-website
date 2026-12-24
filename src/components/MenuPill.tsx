'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef } from 'react';
import { activeItem, productLinks, solutionLinks } from '@/content/nav';

const items = [
  { name: 'Product', href: '/features', links: productLinks },
  { name: 'Solutions', href: null, links: solutionLinks },
  { name: 'Pricing', href: '/pricing', links: null },
  { name: 'Blog', href: '/blog', links: null },
];

/** The ink pill is a second, white-on-ink copy of the menu cut to one item. Moving the cut slides the pill,
 *  recolours the words it passes and animates nothing but clip-path. */
export function MenuPill() {
  const active = activeItem(usePathname());
  const list = useRef<HTMLUListElement>(null);
  const ink = useRef<HTMLDivElement>(null);

  const slideTo = useCallback((name: string | null) => {
    const cover = ink.current, ul = list.current;
    if (!cover || !ul) return;
    const item = name ? ul.querySelector<HTMLElement>(`[data-item="${name}"]`) : null;
    if (!item) { cover.style.opacity = '0'; return; }
    const edge = cover.offsetLeft; // the ink layer sits inside the pill's padding
    const left = item.offsetLeft - edge, right = cover.offsetWidth - left - item.offsetWidth;
    cover.style.opacity = '1';
    cover.style.clipPath = `inset(0 ${right}px 0 ${left}px round 99px)`;
    if (!('ready' in ul.dataset)) void cover.offsetWidth; // place it before transitions switch on
    ul.dataset.ready = '';
  }, []);

  useEffect(() => {
    const place = () => slideTo(active);
    place();
    document.fonts.ready.then(place);
    addEventListener('resize', place);
    return () => removeEventListener('resize', place);
  }, [active, slideTo]);

  const closeOnEscape = (e: React.KeyboardEvent) => {
    if (e.key !== 'Escape') return;
    (e.currentTarget.querySelector('button, a') as HTMLElement | null)?.focus();
    e.currentTarget.setAttribute('data-closed', '');
  };
  const reopen = (e: React.SyntheticEvent<HTMLElement>) => e.currentTarget.removeAttribute('data-closed');

  return (
    <nav aria-label="Main" className="menu-pill" onPointerLeave={() => slideTo(active)}>
      <ul ref={list}>
        {items.map((it) => (
          <li key={it.name} data-item={it.name} data-on={it.name === active || undefined} onPointerEnter={(e) => { slideTo(it.name); reopen(e); }} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) reopen(e); }} onKeyDown={it.links ? closeOnEscape : undefined}>
            {it.href ? <Link href={it.href} aria-current={it.name === active ? 'true' : undefined}>{it.name}</Link> : <button type="button" aria-haspopup="true" onClick={(e) => reopen(e)}>{it.name}</button>}
            {it.links && (
              <div className="menu-pill__drop">
                <ul>{it.links.map((l) => <li key={l.href}><Link href={l.href} onClick={(e) => { e.currentTarget.blur(); e.currentTarget.closest('[data-item]')?.setAttribute('data-closed', ''); }}>{l.name}</Link></li>)}</ul>
              </div>
            )}
          </li>
        ))}
      </ul>
      <div ref={ink} className="menu-pill__ink" aria-hidden>{items.map((it) => <span key={it.name}>{it.name}</span>)}</div>
    </nav>
  );
}
