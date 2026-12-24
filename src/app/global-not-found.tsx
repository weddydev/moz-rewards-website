import type { Metadata } from 'next';
import Link from 'next/link';
import { urbanist } from '@/lib/font';
import './globals.css';

export const metadata: Metadata = { title: 'Page not found | Moz Rewards', description: 'This page does not exist or has moved.' };

const links = [['/', 'Home'], ['/features', 'Features'], ['/pricing', 'Pricing'], ['/contact', 'Contact']] as const;

export default function NotFound() {
  return (
    <html lang="en-GB" className={urbanist.variable}>
      <body>
        <main className="px-(--gutter) py-24">
          <h1>This page isn’t here</h1>
          <p className="mt-5 text-ink-2">It may have moved. Try one of these instead.</p>
          <ul className="mt-8 flex flex-wrap gap-6">
            {links.map(([href, name]) => <li key={href}><Link href={href}>{name}</Link></li>)}
          </ul>
        </main>
      </body>
    </html>
  );
}
