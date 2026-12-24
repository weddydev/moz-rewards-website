/** Wakes the CMS with the server, so the database is up to date, a new one is filled, and scheduled articles go out even before the first visitor */
export async function register() {
  if (process.env.NEXT_RUNTIME !== 'nodejs' || !process.env.DATABASE_URL || process.env.NEXT_PHASE === 'phase-production-build') return;
  try {
    const { cms } = await import('./lib/cms'), { fillWhenNew } = await import('./scripts/fill');
    await fillWhenNew(await cms());
  } catch (error) { console.error('The CMS did not start with the server:', error instanceof Error ? error.message : error); }
}
