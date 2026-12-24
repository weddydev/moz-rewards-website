/** Wakes the CMS with the server, so the database is up to date and scheduled articles go out even before the first visitor */
export async function register() {
  if (process.env.NEXT_RUNTIME !== 'nodejs' || !process.env.DATABASE_URL || process.env.NEXT_PHASE === 'phase-production-build') return;
  const { cms } = await import('./lib/cms');
  await cms().catch((error) => console.error('The CMS did not start with the server:', error instanceof Error ? error.message : error));
}
