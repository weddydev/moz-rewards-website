import { EmptyPage } from '@/components/EmptyPage';
import { getPage } from '@/content/pages';
import { pageMetadata } from '@/lib/seo';

const page = getPage('/get-the-app');
export const metadata = pageMetadata(page);

export default function GetTheAppPage() {
  return <EmptyPage page={page} />;
}
