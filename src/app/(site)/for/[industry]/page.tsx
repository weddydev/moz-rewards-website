import { notFound } from 'next/navigation';
import { PageEnd } from '@/components/Page';
import { childSlugs, findChild } from '@/content/pages';
import { pageMetadata } from '@/lib/seo';
import { trades } from '@/sections/industries';

type Props = PageProps<'/for/[industry]'>;

export const dynamicParams = false;
export const generateStaticParams = () => childSlugs('/for').map((industry) => ({ industry }));

export async function generateMetadata({ params }: Props) {
  const page = findChild('/for', (await params).industry);
  return page ? pageMetadata(page) : {};
}

export default async function IndustryPage({ params }: Props) {
  const trade = trades[(await params).industry];
  if (!trade) notFound();
  return <><main>{trade.body}<PageEnd title={trade.faqTitle} faq={trade.faq} /></main><PageEnd closing={trade.closing} /></>;
}
