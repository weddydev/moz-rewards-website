import 'server-only';

/** Without a database (for example while GitHub builds the site) every page still works, with its built-in content */
export const hasCms = () => Boolean(process.env.DATABASE_URL);

export async function cms() {
  const [{ getPayload }, { default: config }] = await Promise.all([import('payload'), import('@payload-config')]);
  return getPayload({ config });
}
