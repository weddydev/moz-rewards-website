import { EmptyPage } from '@/components/EmptyPage';
import { getPage } from '@/content/pages';
import { pageMetadata } from '@/lib/seo';

const page = getPage('/security');
export const metadata = pageMetadata(page);

export default function SecurityPage() {
  return <EmptyPage page={page} />;
}
