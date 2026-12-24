import type { ReactNode } from 'react';
import { Button } from '@/components/Button';
import { At, Opening, Prop, Tag } from '@/components/Opening';
import { Phone } from '@/components/Phone';
import { bookDemo } from '@/content/nav';
import type { Page } from '@/content/pages';
import type { ShapeName } from '@/content/shapes';

type Tagged = { title: string; text: string; bar?: number };

/** One stage for five trades: a coloured ground, that trade's object, a phone leaning over the edge and two cards */
export function TradeOpening({ page, title, stage, object, screen, top, bottom, size = 64 }: { page: Page; title?: string; stage: [string, string]; object: { name: ShapeName; l: number; t: number; w: number }; screen: { label: string; view: ReactNode }; top: Tagged; bottom: Tagged; size?: number }) {
  return (
    <Opening page={page} title={title} group={{ name: 'Solutions' }} background="var(--color-canvas)" top={250} size={size} textWidth={440} view={[575, 90, 850, 760]}
      pills={<><Button href={bookDemo.href}>{bookDemo.name}</Button><Button href="/pricing" kind="clear">See pricing</Button></>}>
      <At l={640} t={104} w={764} h={724} className="trade-open__stage" style={{ '--s1': stage[0], '--s2': stage[1] } as React.CSSProperties} />
      <Prop {...object} z={2} shadow="0 50px 40px rgb(94 60 4 / .4)" speed={0.96} />
      <At l={588} t={330} z={5} r={-7}><Phone label={screen.label} width={228} height={486} radius={38} pad={6}>{screen.view}</Phone></At>
      <Tag l={1090} t={166} w={262} title={top.title} text={top.text} bar={top.bar} phone={[214, 24]} />
      <Tag l={1060} t={676} w={300} title={bottom.title} text={bottom.text} bar={bottom.bar} order={1} phone={[180, 270]} />
    </Opening>
  );
}
