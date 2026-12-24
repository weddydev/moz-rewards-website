'use client';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/** Loads the motion code once the page is quiet, then binds it to whatever is on this page.
 *  Sections stay Server Components: they only carry data attributes. */
export function Motion() {
  const path = usePathname();
  useEffect(() => {
    let stop: (() => void) | undefined, gone = false;
    const load = () => import('@/motion/start').then((m) => { if (!gone) stop = m.mountPage(); });
    const idle = 'requestIdleCallback' in window ? requestIdleCallback(load, { timeout: 1200 }) : setTimeout(load, 200);
    return () => {
      gone = true;
      if ('cancelIdleCallback' in window) cancelIdleCallback(idle as number); else clearTimeout(idle);
      stop?.();
    };
  }, [path]);
  return null;
}
