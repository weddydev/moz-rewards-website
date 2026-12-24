'use server';
import { appendFile, mkdir } from 'node:fs/promises';
import { headers } from 'next/headers';
import path from 'node:path';
import { z } from 'zod';
import { cms, hasCms } from './cms';
import { tellSales } from './mail';

export type FormState = { ok?: boolean; fail?: string; errors?: Record<string, string>; values?: Record<string, string> };

const contact = z.string().trim().min(1, 'Enter a phone number or an email address').max(160)
  .refine((v) => z.email().safeParse(v).success || /^\+?[\d\s().-]{7,20}$/.test(v), 'Enter a full phone number or email address');
const text = (message: string, max = 120) => z.string().trim().min(1, message).max(max, `Use ${max} characters or fewer`);
const forms = {
  demo: z.object({ name: text('Enter your name'), shop: text('Enter the name of your shop'), contact, region: text('Choose a region'), note: z.string().trim().max(1000, 'Use 1,000 characters or fewer').optional() }),
  region: z.object({ name: text('Enter your name'), place: text('Enter your town and country'), contact }),
  message: z.object({ topic: text('Choose a subject'), name: text('Enter your name'), contact, note: text('Write a short message', 1000) }),
};
export type FormKind = keyof typeof forms;

/** Five requests an hour from one address. One server runs the site, so memory is enough. */
const recent = new Map<string, number[]>();
function tooMany(address: string) {
  const now = Date.now(), times = (recent.get(address) ?? []).filter((t) => now - t < 3_600_000);
  if (recent.size > 5000) recent.clear();
  recent.set(address, [...times, now]);
  return times.length >= 5;
}

/** Cloudflare Turnstile. Checked as soon as the owner's key is set; until then the hidden field and the hourly limit stand guard. */
async function human(token: string, address: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: new URLSearchParams({ secret, response: token, remoteip: address }) }).catch(() => null);
  return res?.ok ? ((await res.json()) as { success: boolean }).success : false;
}

/** Requests go into the CMS. Without one they are lines in a private file, and without that we say so instead of pretending. */
async function save(kind: FormKind, data: { name: string; contact: string } & Record<string, string | undefined>) {
  if (hasCms()) {
    try { await (await cms()).create({ collection: 'demo-requests', data: { kind, ...data }, overrideAccess: true }); return true; }
    catch (error) { console.error('A request could not be saved in the CMS', error instanceof Error ? error.message : ''); }
  }
  const file = process.env.REQUESTS_FILE;
  if (!file) return false;
  try {
    await mkdir(path.dirname(file), { recursive: true });
    await appendFile(file, JSON.stringify({ kind, at: new Date().toISOString(), ...data }) + '\n', { mode: 0o600 });
    return true;
  } catch { return false; }
}

export async function sendRequest(_: FormState, form: FormData): Promise<FormState> {
  const values = Object.fromEntries([...form].filter(([k, v]) => typeof v === 'string' && !k.startsWith('$')).map(([k, v]) => [k, String(v)]));
  const kind = values.kind as FormKind;
  if (!Object.hasOwn(forms, kind)) return { fail: 'Something is missing from this form. Reload the page and try again.' };
  if (values.website) return { ok: true }; // a hidden field that only robots fill in
  const checked = forms[kind].safeParse(values);
  if (!checked.success) return { values, errors: Object.fromEntries(checked.error.issues.map((i) => [String(i.path[0]), i.message]).reverse()) };
  const h = await headers(), address = h.get('cf-connecting-ip') ?? h.get('x-forwarded-for')?.split(',')[0] ?? 'local';
  if (tooMany(address)) return { values, fail: 'You have sent several requests in the last hour. Please try again later.' };
  if (!(await human(values['cf-turnstile-response'] ?? '', address))) return { values, fail: 'We could not check that you are a person. Please try again.' };
  if (!(await save(kind, checked.data))) return { values, fail: 'We could not save your request just now, so nothing has been sent. Your words are still here: please try again in a few minutes.' };
  const { name, contact: reach, ...rest } = checked.data as { name: string; contact: string } & Record<string, string | undefined>;
  await tellSales(`New ${kind === 'message' ? 'message' : 'demo request'} from ${name}`, [['Name', name], ['Contact', reach], ...Object.entries(rest)]);
  return { ok: true };
}
