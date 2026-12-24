import { cursorPill } from './cursor-pill';

/** One pointer pill for every element with data-pill="Label". It is decoration: the card itself is the link. */
export function pills(areas: HTMLElement[]) {
  if (!areas.length) return;
  const stops = areas.map((area) => {
    const pill = document.createElement('div');
    pill.className = 'cursor-pill btn btn-gold'; pill.ariaHidden = 'true'; pill.textContent = area.dataset.pill!;
    document.body.append(pill);
    const stop = cursorPill(area, pill);
    return () => { stop(); pill.remove(); };
  });
  return () => stops.forEach((s) => s());
}
