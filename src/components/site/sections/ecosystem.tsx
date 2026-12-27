import { SITE } from '@/lib/config';
import { Section, SectionHeader } from '@/components/site/section';

export const Ecosystem = () => (
  <Section id='ecosystem' className='bg-card border-b border-border'>
    <div className='grid gap-6 md:grid-cols-[0.95fr_1.05fr]'>
      <SectionHeader title={SITE.ecosystem.title} className='max-w-md' />
      <p className='max-w-[46ch] text-lg leading-relaxed text-muted-foreground lg:text-xl'>
        {SITE.ecosystem.lede}
      </p>
    </div>
  </Section>
);
export default Ecosystem;
