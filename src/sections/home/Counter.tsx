import Link from 'next/link';
import { Bracket } from '@/components/Bracket';
import { Button } from '@/components/Button';
import { Logo } from '@/components/Logo';
import { Phone } from '@/components/Phone';
import { Shape } from '@/components/Shape';
import { counter } from '@/content/home';
import { bookDemo } from '@/content/nav';
import { LiveScreen } from '@/screens/LiveScreen';

/** H8. Requests and messages arrive one after another, alternating between the phone and the pictures around it. */
export function Counter() {
  const [a, b, c] = counter.bubbles;
  return (
    <section className="counter" data-scene="counter" data-live-scene>
      <h2 className="sr-only">{counter.title}</h2><p className="sr-only">{counter.text}</p>
      <Logo className="counter__logo" />
      <div className="counter__links"><Link href="/features/shop-dashboard">For shops</Link><Link href="/get-the-app">For customers</Link></div>
      <div className="counter__scene" data-tilt aria-hidden>
        <div className="counter__pic is-a" data-near=".5"><Bracket color="var(--color-ink)" /><Shape name="ind-cafe" sizes="220px" /><span data-live="1">{a}</span></div>
        <div className="counter__pic is-b" data-near=".9"><Shape name="reward-box" sizes="200px" /><span data-live="3">{b}</span></div>
        <div className="counter__pic is-c" data-near=".7"><Shape name="ind-beauty" sizes="150px" /><span data-live="6">{c}</span></div>
        <div className="counter__pic is-d" data-near=".4"><Bracket color="var(--color-lilac)" /><Shape name="ind-restaurant" sizes="230px" /></div>
      </div>
      <Phone label="The shop's phone: two requests arrive and are approved" width={404} height={860} radius={64} pad={12} className="steps__phone counter__phone"><LiveScreen /></Phone>
      <Button href={bookDemo.href} kind="ink" dot className="counter__pill">{bookDemo.name}</Button>
    </section>
  );
}
