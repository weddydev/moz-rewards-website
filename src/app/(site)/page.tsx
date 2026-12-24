import { Closing } from '@/components/Closing';
import { JsonLd } from '@/components/JsonLd';
import { closing } from '@/content/home';
import { getPage } from '@/content/pages';
import { pageGraph, pageMetadata } from '@/lib/seo';
import { Journey } from '@/sections/home/Journey';
import { Steps } from '@/sections/home/Steps';

const page = getPage('/');
export const metadata = pageMetadata(page);

export default function HomePage() {
  return (
    <>
      <main>
        <JsonLd data={pageGraph(page)} />
        <Journey />
        <Steps />
      </main>
      <Closing title={closing.title} text={closing.text} />
    </>
  );
}
