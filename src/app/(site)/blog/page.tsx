import { EmptyPage } from '@/components/EmptyPage';
import { getPage } from '@/content/pages';
import { pageMetadata } from '@/lib/seo';

const page = getPage('/blog');
export const metadata = pageMetadata(page);

export default function BlogPage() {
  return <EmptyPage page={page} />;
}
