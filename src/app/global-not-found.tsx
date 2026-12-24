import type { Metadata } from 'next';
import Link from 'next/link';
import { GoldDrop } from '@/components/GoldDrop';
import { Logo } from '@/components/Logo';
import { Shape } from '@/components/Shape';
import { urbanist } from '@/lib/font';
import './globals.css';

export const metadata: Metadata = { title: 'Page not found | Moz Rewards', description: 'This page does not exist or has moved.' };

const links = [['/', 'Home'], ['/features', 'Features'], ['/pricing', 'Pricing'], ['/contact', 'Contact']] as const;

export default function NotFound() {
  return (
    <html lang="en-GB" className={urbanist.variable}>
      <body>
        <main className="lost">
          <Link href="/" aria-label="Moz Rewards, home" className="lost__logo"><Logo /></Link>
          <GoldDrop><Shape name="drop" sizes="260px" eager /></GoldDrop>
          <h1>This page isn’t here</h1>
          <p className="soft">It may have moved. One of these might help.</p>
          <ul>
            {links.map(([href, name]) => <li key={href}><Link href={href} className="btn btn-clear">{name}</Link></li>)}
          </ul>
        </main>
      </body>
    </html>
  );
}
