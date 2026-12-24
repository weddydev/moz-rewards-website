import Link from 'next/link';
import { pages } from '@/content/pages';

/** Phase 0 stand-in for the menu and footer, so every address can be reached. Phase 1 replaces it. */
export function PlainLinks() {
  return (
    <nav aria-label="All pages" className="border-t border-champagne px-(--gutter) py-10">
      <ul className="flex flex-wrap gap-x-6 gap-y-3">
        {pages.map((p) => <li key={p.path}><Link href={p.path}>{p.name}</Link></li>)}
      </ul>
    </nav>
  );
}
