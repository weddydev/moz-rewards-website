import { EmptyPage } from '@/components/EmptyPage';
import { getPage } from '@/content/pages';
import { pageMetadata } from '@/lib/seo';

const page = getPage('/book-a-demo');
export const metadata = pageMetadata(page);

export default function BookADemoPage() {
  return <EmptyPage page={page} />;
}
