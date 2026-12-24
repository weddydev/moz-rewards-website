import { Button } from '@/components/Button';
import { Lines } from '@/components/Lines';
import { Opening, Prop } from '@/components/Opening';
import { PageEnd } from '@/components/Page';
import { RequestForm } from '@/components/RequestForm';
import { Shape } from '@/components/Shape';
import { bookDemo, email, help } from '@/content/nav';
import { getPage } from '@/content/pages';
import { getWhatsapp } from '@/lib/prices';
import { pageMetadata } from '@/lib/seo';

const page = getPage('/contact');
export const metadata = pageMetadata(page);

const ways = [
  { title: 'Thinking about it', text: 'You run a shop and want to see how Moz Rewards would work at your counter.', shape: 'pebble', tint: 'honey', link: <Button href={bookDemo.href}>{bookDemo.name}</Button> },
  { title: 'Already with us', text: 'Something at the counter needs attention: a tag, a member of staff or a setting.', shape: 'reward-box', tint: 'lilac', link: <Button href="#message" kind="ink">Write to us</Button> },
  { title: 'Collecting gold', text: 'You are a customer with a question about your points, a reward or your account.', shape: 'ingot-75', tint: 'mint', link: <Button href={help.href} kind="clear">Open the help pages</Button> },
] as const;

export default async function ContactPage() {
  const whatsapp = await getWhatsapp();
  return (
    <>
      <main>
        <Opening page={page} align="centre" top={250} size={92} view={[110, 110, 1200, 640]} className="contact-open" background="radial-gradient(50vw 50svh at 82% 30%, #f3efff, transparent 70%), radial-gradient(50vw 60svh at 14% 80%, #fff0c9, transparent 70%), #fffefb">
          <Prop name="pebble" l={150} t={430} w={360} r={-8} shadow="0 40px 34px rgb(94 60 4 / .25)" speed={1.08} />
          <Prop name="glass-ring" l={960} t={130} w={330} r={10} shadow="0 40px 34px rgb(94 60 4 / .2)" speed={0.9} />
          <Prop name="drop" l={860} t={560} w={130} shadow="0 24px 20px rgb(94 60 4 / .3)" speed={1.15} />
        </Opening>
        <ul className="contact-ways" data-reveal="cards">
          {ways.map((w) => <li key={w.title} className={`is-${w.tint}`}><Shape name={w.shape} sizes="(max-width: 899px) 80vw, 30vw" /><div className="glass"><h2>{w.title}</h2><p>{w.text}</p>{w.link}</div></li>)}
        </ul>
        <section className="contact-form" id="message">
          <div><h2 data-reveal="words"><Lines text={'Leave us\na message'} /></h2><p className="soft" data-reveal="lines">Four short boxes. Tell us how to reach you and we will reply.</p>
            <ul className="contact-whatsapp">
              {whatsapp.length > 0 ? whatsapp.map((w) => <li key={w.name}><Button href={w.href} kind="clear">WhatsApp, {w.name}</Button></li>) : <li className="contact-soon">WhatsApp <span>Coming soon</span></li>}
              {email ? <li><Button href={`mailto:${email}`} kind="clear">{email}</Button></li> : <li className="contact-soon">Email <span>Coming soon</span></li>}
            </ul></div>
          <div className="contact-form__panel"><RequestForm kind="message" button="Send message" thanks={{ title: 'Message received', text: 'Thank you. We will reply to the phone number or email you gave us.' }} fields={[
            { name: 'topic', label: 'What is it about?', kind: 'select', options: ['Moz Rewards for my shop', 'Support for my shop', 'My gold or a reward', 'Something else'].map((t) => ({ value: t, name: t })) },
            { name: 'name', label: 'Your name', auto: 'name', pair: true }, { name: 'contact', label: 'Phone or email', pair: true }, { name: 'note', label: 'Your message', kind: 'area' }]} /></div>
        </section>
      </main>
      <PageEnd closing={{ title: 'Rather see it\nthan read about it?', text: 'A demo answers most questions.' }} />
    </>
  );
}
