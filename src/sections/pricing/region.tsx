'use client';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { Calculator } from '@/components/Calculator';
import { regions } from '@/content/nav';

type Code = (typeof regions)[number]['code'];
const known = (c: string | null | undefined): Code | null => regions.find((r) => r.code === c)?.code ?? null;
const Region = createContext<{ code: Code; choose: (c: Code) => void }>({ code: 'gb', choose: () => {} });
export const useRegion = () => useContext(Region);

/** Order: the address, then the saved choice, then the country, then the UK. */
export function RegionProvider({ children }: { children: ReactNode }) {
  const [code, setCode] = useState<Code>('gb');
  useEffect(() => {
    const asked = known(new URLSearchParams(location.search).get('region')) ?? known(document.cookie.match(/(?:^|; )region=(\w+)/)?.[1]);
    const stop = new AbortController();
    if (asked) queueMicrotask(() => setCode(asked));
    else fetch('/api/region', { signal: stop.signal }).then((r) => r.json()).then((r: { region: string | null }) => { const c = known(r.region); if (c) setCode(c); }).catch(() => {});
    return () => stop.abort();
  }, []);
  const choose = (c: Code) => {
    setCode(c);
    history.replaceState(history.state, '', `?region=${c}`);
    document.cookie = `region=${c}; max-age=15552000; path=/; samesite=lax${location.protocol === 'https:' ? '; secure' : ''}`;
  };
  return <Region.Provider value={{ code, choose }}><div data-region={code} className="contents">{children}</div></Region.Provider>;
}

export function RegionSelect() {
  const { code, choose } = useRegion();
  return (
    <div className="region-select">
      <label htmlFor="region">Prices shown for</label>
      <span className="btn btn-clear"><select id="region" value={code} onChange={(e) => choose(e.target.value as Code)}>{regions.map((r) => <option key={r.code} value={r.code}>{r.name}, {r.symbol}</option>)}</select></span>
    </div>
  );
}

/** Every region's price is in the page. The digits of the chosen one roll into place, 0.04 s apart. */
export function Price({ prices }: { prices: Partial<Record<Code, string>> }) {
  const { code } = useRegion();
  return (
    <div className="plan-price">
      {regions.map((r) => (
        <div key={r.code} data-on={r.code === code || undefined} aria-hidden={r.code !== code || undefined}>
          <span className="sr-only">{r.name}: {prices[r.code] ?? 'ask us for a price'}</span>
          <span aria-hidden className={prices[r.code] ? undefined : 'is-ask'}>{prices[r.code] ? [...prices[r.code]!].map((c, i) => <i key={i} style={{ transitionDelay: `${i * 0.04}s` }}>{c}</i>) : 'Ask us for a price'}</span>
        </div>
      ))}
    </div>
  );
}

/** Where the spend slider starts and how far it goes in each currency. The visitor sets the real number. */
const spend: Record<Code, [number, number, number, number]> = { gb: [8, 1, 100, 1], pk: [800, 100, 10000, 100], sa: [30, 5, 500, 5], tr: [200, 10, 3000, 10], in: [250, 20, 5000, 10] };
export function RegionCalculator() {
  const { code } = useRegion(), r = regions.find((x) => x.code === code)!;
  return <Calculator key={code} symbol={r.symbol.length > 1 ? `${r.symbol} ` : r.symbol} start={{ spend: spend[code][0] }} range={spend[code].slice(1) as [number, number, number]} />;
}
