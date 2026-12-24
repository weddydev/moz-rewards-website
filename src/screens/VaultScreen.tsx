import type { ReactNode } from 'react';
import { Ingot, type Level } from '@/components/Ingot';

type Props = { kicker?: string; title: string; levels?: Level[]; line: ReactNode; sub: string; action: string; eager?: boolean };

/** The customer's side of the app: gold building up in the vault */
export function VaultScreen({ kicker = 'Brew & Bloom Café', title, levels = [75], line, sub, action, eager }: Props) {
  return (
    <div className="scr-vault">
      <div className="scr-vault__head"><div className="scr-vault__kicker">{kicker}</div><div className="scr-vault__title">{title}</div></div>
      <Ingot levels={levels} eager={eager} />
      <div className="scr-vault__line">{line}<div>{sub}</div></div>
      <span className="btn btn-gold">{action}</span>
    </div>
  );
}
