import Link from 'next/link';
import { SITE } from '@/lib/config';
import { Section, SectionHeader } from '@/components/site/section';

export const About = () => (
  <Section id='about' className='bg-card'>
    <div className='grid gap-6 md:grid-cols-[0.95fr_1.05fr]'>
      <SectionHeader title={SITE.aboutTitle} />
      <div>
        <p className='mb-5 max-w-[50ch] text-lg leading-relaxed text-muted-foreground'>
          {SITE.about[0]}
        </p>
        <Link
          href='/about'
          className='site-link inline-flex min-h-11 items-center'
        >
          More about the company
        </Link>
      </div>
    </div>
  </Section>
);
export default About;
