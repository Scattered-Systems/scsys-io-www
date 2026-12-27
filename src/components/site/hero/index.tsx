import { ArrowDown } from 'lucide-react';
import { SITE } from '@/lib/config';
import { WorkspaceField } from './field';
import { ctaPrimary } from '@/components/site/cta';

export const Hero = () => (
  <section id='top' className='border-b border-border pt-20'>
    <div className='site-container grid items-center gap-6 py-12 sm:py-16 md:grid-cols-[0.95fr_1.05fr] lg:py-20'>
      <div>
        <h1 className='hero-title'>
          {SITE.hero.lines.map((line) => (
            <span className='block' key={line}>
              {line}
            </span>
          ))}
        </h1>
        <p className='mt-6 max-w-[40ch] text-lg leading-relaxed text-muted-foreground lg:text-xl'>
          {SITE.intro}
        </p>
        <a href={SITE.hero.primary.href} className={`${ctaPrimary} mt-8`}>
          {SITE.hero.primary.label}
          <ArrowDown aria-hidden className='size-4' />
        </a>
      </div>
      <WorkspaceField />
    </div>
  </section>
);
export default Hero;
