import { EmptyPage } from '@/components/EmptyPage';
import { getPage } from '@/content/pages';
import { pageMetadata } from '@/lib/seo';

const page = getPage('/features');
export const metadata = pageMetadata(page);

export default function FeaturesPage() {
  return <EmptyPage page={page} />;
}
