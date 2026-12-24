import 'server-only';

/** Tells sales about a new request through Resend. The request is already saved, so a failed email loses nothing. */
export async function tellSales(subject: string, lines: [string, string | undefined][]) {
  const { RESEND_API_KEY: key, MAIL_FROM: from, SALES_EMAIL: to } = process.env;
  if (!key || !from || !to) return;
  const text = lines.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n');
  const res = await fetch('https://api.resend.com/emails', { method: 'POST', signal: AbortSignal.timeout(8000), headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ from, to, subject, text }) }).catch(() => null);
  if (!res?.ok) console.error(`The email about a new request was not sent${res ? ` (${res.status})` : ''}. The request itself is saved.`);
}
