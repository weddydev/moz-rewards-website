import { EmptyPage } from '@/components/EmptyPage';
import { getPage } from '@/content/pages';
import { pageMetadata } from '@/lib/seo';

const page = getPage('/about');
export const metadata = pageMetadata(page);

export default function AboutPage() {
  return <EmptyPage page={page} />;
}
