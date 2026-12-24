import Link from 'next/link';
import type { Page } from '@/content/pages';
import { breadcrumbs, pageGraph } from '@/lib/seo';
import { Closing } from './Closing';
import { JsonLd } from './JsonLd';

/** Phase 0 stand-in: heading, one line and breadcrumbs. Each page replaces it with its own sections. */
export function EmptyPage({ page }: { page: Page }) {
  const trail = breadcrumbs(page);
  return (
    <>
    <main className="px-(--gutter) pt-40 pb-32">
      <JsonLd data={pageGraph(page)} />
      {trail.length > 1 && (
        <nav aria-label="Breadcrumb" className="mb-6 text-ink-2">
          <ol className="flex flex-wrap gap-2">
            {trail.map((p, i) => (
              <li key={p.path} className="flex gap-2">
                {i > 0 && <span aria-hidden>/</span>}
                {p === page ? <span aria-current="page">{p.name}</span> : <Link href={p.path}>{p.name}</Link>}
              </li>
            ))}
          </ol>
        </nav>
      )}
      <h1>{page.h1}</h1>
      <p className="mt-5 max-w-[60ch] text-ink-2">{page.intro}</p>
    </main>
    <Closing title={'See it at a counter\nlike yours'} text="A short demo, with your own shop in mind." />
    </>
  );
}
