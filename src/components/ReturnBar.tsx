'use client';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { bookDemo } from '@/content/nav';
import { Logo } from './Logo';

/** After the header has scrolled away, a small pill comes back whenever the visitor scrolls up */
export function ReturnBar() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY, el = bar.current;
      if (!el || Math.abs(y - last) < 6) return;
      const show = y < last && y > innerHeight * 0.9;
      el.toggleAttribute('data-show', show);
      el.inert = !show;
      last = y;
    };
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div ref={bar} className="return-bar" inert>
      <Link href="/" prefetch={false} aria-label="Moz Rewards, home"><Logo /></Link>
      <button type="button" popoverTarget="menu">Menu</button>
      <Link href={bookDemo.href} className="btn btn-gold btn-sm">{bookDemo.name}</Link>
    </div>
  );
}
