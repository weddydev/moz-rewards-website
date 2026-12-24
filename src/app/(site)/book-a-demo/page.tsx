import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { At, Prop, Tag } from '@/components/Opening';
import { Phone } from '@/components/Phone';
import { RequestForm } from '@/components/RequestForm';
import { regions } from '@/content/nav';
import { getPage } from '@/content/pages';
import { pageGraph, pageMetadata } from '@/lib/seo';
import { vars } from '@/lib/u';
import { VaultScreen } from '@/screens/VaultScreen';

const page = getPage('/book-a-demo');
export const metadata = pageMetadata(page);

export default function BookADemoPage() {
  return (
    <main className="demo">
      <JsonLd data={pageGraph(page)} />
      <Link href="/" className="btn btn-clear btn-sm demo__close">Close</Link>
      <section className="opening" data-scene="opening" data-tilt="" style={vars({ '--ox': 690, '--oy': 110, '--ow': 760, '--oh': 730 })}>
        <div className="glass demo__form">
          <RequestForm kind="demo" button="Book my demo" thanks={{ title: 'Thank you', text: 'We have your details. Someone from Moz Rewards will be in touch to arrange a time.' }}
            head={<><h1>{page.h1}</h1><p className="soft">Tell us about your shop. It takes about a minute.</p></>}
            fields={[
              { name: 'name', label: 'Your name', auto: 'name', pair: true }, { name: 'shop', label: 'Shop name', auto: 'organization', pair: true }, { name: 'contact', label: 'Phone or email' },
              { name: 'region', label: 'Region', kind: 'select', options: [...regions.map((r) => ({ value: r.name, name: r.name })), { value: 'Somewhere else', name: 'Somewhere else' }] },
              { name: 'note', label: 'Anything we should know? (optional)' },
            ]} />
        </div>
        <div className="opening__canvas"><div className="opening__plane">
          <Prop name="archway" l={690} t={120} w={760} shadow="0 50px 40px rgb(94 60 4 / .25)" />
          <At l={946} t={300} z={4}><Phone label="A customer's vault: 720 of 1,000 gold" width={248} height={528} radius={41}><VaultScreen title="+80 gold" line="720 of 1,000 gold" sub="1 more visit to your reward" action="Request points" eager /></Phone></At>
          <Tag l={1130} t={250} w={240} title="What happens next" phone={[196, 60]}><ol><li>We call you back</li><li>We show you the app</li><li>You decide</li></ol></Tag>
        </div></div>
      </section>
    </main>
  );
}
