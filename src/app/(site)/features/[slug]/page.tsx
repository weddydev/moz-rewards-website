import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { PageEnd } from '@/components/Page';
import { pageFaq } from '@/content/page-faq';
import { childSlugs, findChild } from '@/content/pages';
import { pageMetadata } from '@/lib/seo';
import { GoldVault } from '@/sections/features/GoldVault';
import { Offers } from '@/sections/features/Offers';
import { QrNfc } from '@/sections/features/QrNfc';
import { Reviews } from '@/sections/features/Reviews';
import { ShopDashboard } from '@/sections/features/ShopDashboard';
import { StackTheGold } from '@/sections/features/StackTheGold';

type Props = PageProps<'/features/[slug]'>;
type Slug = keyof typeof pageFaq;

const bodies: Record<string, { faq: Slug; body: ReactNode; title: string; closing: { title: string; text: string } }> = {
  'gold-vault': { faq: 'gold-vault', body: <GoldVault />, title: 'About the vault', closing: { title: 'Put a vault\nin their pocket', text: 'See an ingot fill in a short demo.' } },
  'qr-nfc': { faq: 'qr-nfc', body: <QrNfc />, title: 'Tags, codes\nand phones', closing: { title: 'Hold your phone\nto the counter', text: 'We will show you the tag, the code and the page behind them.' } },
  offers: { faq: 'offers', body: <Offers />, title: 'How offers run', closing: { title: 'Which hour would\nyou like to fill?', text: 'Bring your quietest one to the demo.' } },
  reviews: { faq: 'reviews', body: <Reviews />, title: 'Fair questions', closing: { title: 'Hear what they\nreally think', text: 'See both sides of the feedback screen in a demo.' } },
  'shop-dashboard': { faq: 'shop-dashboard', body: <ShopDashboard />, title: 'Running the\ncounter', closing: { title: 'Try the seat\nbehind the counter', text: 'We will open the dashboard and let you drive.' } },
  'stack-the-gold': { faq: 'stack-the-gold', body: <StackTheGold />, title: 'Before you play', closing: { title: 'Give the queue\nsomething to do', text: 'See the game at a counter like yours.' } },
};

export const dynamicParams = false;
export const generateStaticParams = () => childSlugs('/features').map((slug) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const page = findChild('/features', (await params).slug);
  return page ? pageMetadata(page) : {};
}

export default async function FeaturePage({ params }: Props) {
  const page = bodies[(await params).slug];
  if (!page) notFound();
  return <><main>{page.body}<PageEnd title={page.title} faq={pageFaq[page.faq]} /></main><PageEnd closing={page.closing} /></>;
}
