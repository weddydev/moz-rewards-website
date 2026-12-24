import type { ReactNode } from 'react';
import type { Question } from '@/content/faq';
import { Closing } from './Closing';
import { Faq } from './Faq';

/** What every inner page shares: its sections, then questions, then the closing panel with the footer */
export function PageEnd({ faq, title, closing }: { faq?: Question[]; title?: string; closing?: { title: string; text: string } }) {
  return (
    <>
      {faq && <Faq title={title} groups={[{ name: 'Questions', list: faq }]} />}
      {closing && <Closing {...closing} />}
    </>
  );
}
export const Main = ({ children }: { children: ReactNode }) => <main>{children}</main>;
