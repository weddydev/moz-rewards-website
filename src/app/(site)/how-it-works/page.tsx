import { EmptyPage } from '@/components/EmptyPage';
import { getPage } from '@/content/pages';
import { pageMetadata } from '@/lib/seo';

const page = getPage('/how-it-works');
export const metadata = pageMetadata(page);

export default function HowItWorksPage() {
  return <EmptyPage page={page} />;
}
