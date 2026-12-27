import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SITE } from '@/lib/config';
import { WorkspaceField } from './field';

export const Hero = () => (
  <section id='ecosystem' className='pt-20'>
    <div className='site-container grid items-center gap-6 pt-12 pb-6 sm:py-12 md:grid-cols-[0.95fr_1.05fr] lg:py-14'>
      <div>
        <h1 className='hero-title'>
          {SITE.hero.lines.map((line) => (
            <span className='block' key={line}>
              {line}
            </span>
          ))}
        </h1>
        <p className='mt-6 max-w-[37ch] text-lg leading-relaxed text-muted-foreground lg:text-xl'>
          {SITE.intro}
        </p>
        <Link href={SITE.hero.primary.href} className='reading-link mt-6'>
          {SITE.hero.primary.label}
          <ArrowRight aria-hidden className='size-4' />
        </Link>
      </div>
      <WorkspaceField />
    </div>
  </section>
);
export default Hero;
