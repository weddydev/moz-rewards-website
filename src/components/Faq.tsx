import type { Question } from '@/content/faq';
import { FaqTabs } from './FaqTabs';
import { Lines } from './Lines';

export function Faq({ title = 'Good questions,\nplain answers', text = 'If yours is not here, ask us on the contact page.', groups }: { title?: string; text?: string; groups: { name: string; list: Question[] }[] }) {
  return (
    <section className="faq" data-scene="faq">
      <div className="faq__head"><h2 data-reveal="words"><Lines text={title} /></h2><p className="soft" data-reveal="lines">{text}</p></div>
      <FaqTabs groups={groups} />
    </section>
  );
}
