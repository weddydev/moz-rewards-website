import { notFound } from 'next/navigation';
import { EmptyPage } from '@/components/EmptyPage';
import { childSlugs, findChild } from '@/content/pages';
import { pageMetadata } from '@/lib/seo';

type Props = PageProps<'/legal/[slug]'>;

export const dynamicParams = false;
export const generateStaticParams = () => childSlugs('/legal').map((slug) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const page = findChild('/legal', (await params).slug);
  return page ? pageMetadata(page) : {};
}

export default async function LegalPage({ params }: Props) {
  const page = findChild('/legal', (await params).slug);
  if (!page) notFound();
  return <EmptyPage page={page} />;
}
