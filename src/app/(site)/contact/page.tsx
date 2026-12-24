import { EmptyPage } from '@/components/EmptyPage';
import { getPage } from '@/content/pages';
import { pageMetadata } from '@/lib/seo';

const page = getPage('/contact');
export const metadata = pageMetadata(page);

export default function ContactPage() {
  return <EmptyPage page={page} />;
}
