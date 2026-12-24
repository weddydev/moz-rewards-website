import { Calculator } from '@/components/Calculator';
import { Closing } from '@/components/Closing';
import { Faq } from '@/components/Faq';
import { JsonLd } from '@/components/JsonLd';
import { homeFaq } from '@/content/faq';
import { closing } from '@/content/home';
import { getPage } from '@/content/pages';
import { homeGraph, pageMetadata } from '@/lib/seo';
import { Counter } from '@/sections/home/Counter';
import { Film } from '@/sections/home/Film';
import { Industries } from '@/sections/home/Industries';
import { Journey } from '@/sections/home/Journey';
import { Latest } from '@/sections/home/Latest';
import { Regions } from '@/sections/home/Regions';
import { Split } from '@/sections/home/Split';
import { Statement } from '@/sections/home/Statement';
import { Steps } from '@/sections/home/Steps';
import { Why } from '@/sections/home/Why';

const page = getPage('/');
export const metadata = pageMetadata(page);

export default function HomePage() {
  return (
    <>
      <main>
        <JsonLd data={homeGraph(page)} />
        <Journey />
        <Film />
        <Split />
        <Statement />
        <Steps />
        <Industries />
        <Regions />
        <Counter />
        <Why />
        <section className="calc-section" data-scene="calculator"><Calculator /></section>
        <Faq groups={homeFaq} />
        <Latest />
      </main>
      <Closing title={closing.title} text={closing.text} />
    </>
  );
}
