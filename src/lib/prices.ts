import 'server-only';
import { unstable_cache } from 'next/cache';
import { regions } from '@/content/nav';
import { included, plans, type Plan } from '@/content/plans';
import { cms, hasCms } from './cms';

/** Prices, small lines and ticks from the CMS, on top of what the site already knows */
export const getPlans = unstable_cache(async (): Promise<(Plan & { features: string[] })[]> => {
  const docs = hasCms() ? (await (await cms()).find({ collection: 'plans', limit: 10 })).docs : [];
  return plans.map((p) => {
    const d = docs.find((x) => x.name === p.name);
    const price = Object.fromEntries(regions.flatMap((r) => { const v = d?.prices?.[r.code]?.trim(); return v ? [[r.code, v]] : []; }));
    return { ...p, period: d?.period ?? p.period, price, features: d?.features?.length ? d.features.map((f) => f.text) : included };
  });
}, ['plans'], { tags: ['plans'], revalidate: 60 });

/** Only regions that have a WhatsApp number. Nothing is shown until the owner adds one. */
export const getWhatsapp = unstable_cache(async () => {
  if (!hasCms()) return [];
  const { docs } = await (await cms()).find({ collection: 'regions', sort: 'order', limit: 10 });
  return docs.flatMap((r) => r.whatsapp ? [{ name: r.name, number: r.whatsapp, href: `https://wa.me/${r.whatsapp.replace(/\D/g, '')}` }] : []);
}, ['whatsapp'], { tags: ['regions'], revalidate: 60 });
