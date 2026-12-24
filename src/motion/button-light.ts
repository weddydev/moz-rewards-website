/** The highlight on buttons follows the pointer. One listener for the whole page. Full tier only. */
export function buttonLight(root: Document | HTMLElement = document) {
  const move = (e: Event) => {
    const p = e as PointerEvent; const b = (p.target as Element | null)?.closest?.<HTMLElement>('.btn'); if (!b) return;
    b.style.setProperty('--mx', `${p.offsetX}px`); b.style.setProperty('--my', `${p.offsetY}px`);
  };
  root.addEventListener('pointermove', move, { passive: true });
  return () => root.removeEventListener('pointermove', move);
}
