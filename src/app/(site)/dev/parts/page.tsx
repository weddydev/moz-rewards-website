import { notFound } from 'next/navigation';
import { Bloom } from '@/components/Bloom';
import { Bracket } from '@/components/Bracket';
import { Button } from '@/components/Button';
import { Closing } from '@/components/Closing';
import { Ingot, type Level } from '@/components/Ingot';
import { Phone, Tablet } from '@/components/Phone';
import { Shape } from '@/components/Shape';
import { shapes, type ShapeName } from '@/content/shapes';
import { u } from '@/lib/u';
import { CounterScreen } from '@/screens/CounterScreen';
import { RequestsScreen } from '@/screens/DashboardScreen';
import { VaultScreen } from '@/screens/VaultScreen';

export const metadata = { title: 'Parts', robots: { index: false } };

const Row = ({ name, children, wash }: { name: string; children: React.ReactNode; wash?: boolean }) => (
  <section className={`px-(--gutter) py-14 ${wash ? 'bg-honey' : ''}`}><h2 className="mb-8 text-2xl!">{name}</h2><div className="flex flex-wrap items-start gap-10">{children}</div></section>
);

/** Every shared part on one page. Not built for production: set DEV_PARTS=1 to include it in a local build. */
export default function PartsPage() {
  if (process.env.NODE_ENV === 'production' && process.env.DEV_PARTS !== '1') notFound();
  const levels: Level[] = [0, 25, 50, 75, 100];
  return (
    <>
      <main className="pt-32">
        <h1 className="px-(--gutter)">Parts</h1>
        <Row name="Buttons" wash>
          <Button href="#">Book a demo</Button><Button href="#" kind="ink">Get started</Button><Button href="#" kind="clear">See pricing</Button><Button href="#" kind="ink" small dot>Get started</Button>
          <div className="glass p-6">Glass card over colour</div><div className="glass glass-ink p-6">Dark glass, once a page at most</div>
        </Row>
        <Row name="Phone, tablet and bracket">
          <div className="relative"><Bracket style={{ left: u(-28), top: u(-26) }} /><Phone label="Gold vault"><VaultScreen title="+80 gold" line="720 of 1,000 gold" sub="1 more visit to your reward" action="Request points" /></Phone></div>
          <Phone label="Requests" width={404} height={860} radius={64} pad={12}><CounterScreen /></Phone>
          <Tablet label="Dashboard"><RequestsScreen /></Tablet>
        </Row>
        <Row name="Ingot levels">{levels.map((l) => <Ingot key={l} levels={[l]} className="w-40" />)}</Row>
        <Row name="Bloom"><Bloom className="relative! w-[480px] max-w-full" /></Row>
        <Row name="Shapes">{(Object.keys(shapes) as ShapeName[]).filter((s) => !s.startsWith('bloom') && !s.startsWith('ingot')).map((s) => <figure key={s} className="w-36 text-sm"><Shape name={s} sizes="150px" /><figcaption>{s}</figcaption></figure>)}</Row>
      </main>
      <Closing title={'Final call to action\non two lines'} text="One supporting line, up to 80 characters" />
    </>
  );
}
