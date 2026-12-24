import { notFound } from 'next/navigation';
import { EmptyPage } from '@/components/EmptyPage';
import { childSlugs, findChild } from '@/content/pages';
import { pageMetadata } from '@/lib/seo';

type Props = PageProps<'/for/[industry]'>;

export const dynamicParams = false;
export const generateStaticParams = () => childSlugs('/for').map((industry) => ({ industry }));

export async function generateMetadata({ params }: Props) {
  const page = findChild('/for', (await params).industry);
  return page ? pageMetadata(page) : {};
}

export default async function IndustryPage({ params }: Props) {
  const page = findChild('/for', (await params).industry);
  if (!page) notFound();
  return <EmptyPage page={page} />;
}
