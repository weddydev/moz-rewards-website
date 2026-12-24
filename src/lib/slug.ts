/** "Filling quiet Tuesdays" becomes filling-quiet-tuesdays */
export const slugify = (text: unknown) => String(text ?? '').normalize('NFKD').replace(/[\u0300-\u036f’']/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80).replace(/-+$/, '');
