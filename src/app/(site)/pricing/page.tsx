import { EmptyPage } from '@/components/EmptyPage';
import { getPage } from '@/content/pages';
import { pageMetadata } from '@/lib/seo';

const page = getPage('/pricing');
export const metadata = pageMetadata(page);

export default function PricingPage() {
  return <EmptyPage page={page} />;
}
