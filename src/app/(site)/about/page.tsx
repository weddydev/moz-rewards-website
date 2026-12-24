import { PageEnd } from '@/components/Page';
import { getPage } from '@/content/pages';
import { pageMetadata } from '@/lib/seo';
import { WhyGold } from '@/sections/company/WhyGold';
import { Regions } from '@/sections/home/Regions';
import { BigNumber } from '@/sections/shared/BigNumber';

const page = getPage('/about');
export const metadata = pageMetadata(page);

export default function AboutPage() {
  return (
    <>
      <main>
        <WhyGold page={page} />
        <div className="about-words"><BigNumber line="Gold is worth keeping" text="A point is a number on a receipt. Gold is something you look after. We wanted a customer to feel that a visit had left something behind, so each one fills a little of a glass ingot, and nobody has to explain what a full one means." shape="glass-ring" size={0.95} cut={64} tint="honey" /></div>
        <Regions />
      </main>
      <PageEnd closing={{ title: 'Come and see\nwhat we make', text: 'Ten minutes at a counter says more than this page.' }} />
    </>
  );
}
