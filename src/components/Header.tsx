import Link from 'next/link';
import { bookDemo, getStarted, logIn } from '@/content/nav';
import { Button } from './Button';
import { Logo } from './Logo';
import { MenuPill } from './MenuPill';
import { MenuSheet } from './MenuSheet';
import { ReturnBar } from './ReturnBar';

export function Header() {
  return (
    <>
      <header className="site-header">
        <Link href="/" prefetch={false} aria-label="Moz Rewards, home"><Logo /></Link>
        <MenuPill />
        <div className="site-header__end">
          <a href={logIn.href}>{logIn.name}</a>
          <a href={getStarted.href}>{getStarted.name}</a>
          <Button href={bookDemo.href} kind="ink" small>{bookDemo.name}</Button>
        </div>
        <MenuSheet />
      </header>
      <ReturnBar />
    </>
  );
}
