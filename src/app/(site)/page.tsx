import { EmptyPage } from '@/components/EmptyPage';
import { getPage } from '@/content/pages';
import { pageMetadata } from '@/lib/seo';

const page = getPage('/');
export const metadata = pageMetadata(page);

export default function HomePage() {
  return <EmptyPage page={page} />;
}
