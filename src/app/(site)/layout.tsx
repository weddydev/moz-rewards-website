import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/Header';
import { Motion } from '@/components/Motion';
import { urbanist } from '@/lib/font';
import { SITE_URL } from '@/lib/site';
import '../globals.css';

export const metadata: Metadata = { metadataBase: new URL(SITE_URL) };
export const viewport: Viewport = { themeColor: '#fffefb' };

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={urbanist.variable}>
      <body>
        <Header />
        {children}
        <Motion />
      </body>
    </html>
  );
}
