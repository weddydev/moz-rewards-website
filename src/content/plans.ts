import type { regions } from './nav';

type Region = (typeof regions)[number]['code'];
export type Plan = { name: 'Monthly' | 'Lifetime'; period: string; /** Set by the owner, later by the CMS. No price means we show "Ask us for a price". */ price: Partial<Record<Region, string>> };

export const plans: [Plan, Plan] = [
  { name: 'Monthly', period: 'a month, cancel any time', price: {} },
  { name: 'Lifetime', period: 'once, no monthly fee', price: {} },
];
export const included = ['NFC tag, poster and table tent', 'Gold Vault for every customer', 'Shop offers and happy hours', 'Requests your staff approve', 'Daily limits and staff roles', 'Private feedback after a visit', 'Stack the Gold, free to play'];
