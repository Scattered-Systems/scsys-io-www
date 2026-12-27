import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Hero } from '@/components/site/hero';
import { SITE } from '@/lib/config';

export const metadata: Metadata = { alternates: { canonical: '/' } };

export default function Home() {
  return (
    <>
      <Hero />
      <section className='site-container pb-16 sm:pb-24'>
        <div className='spread border-t border-foreground pt-8'>
          <h2 className='site-heading'>
            <Link href='/products' className='hover:underline'>
              Products
            </Link>
          </h2>
          <div className='divide-y divide-border'>
            {(['proton', 'reaction'] as const).map((id) => (
              <Link
                id={id}
                key={id}
                href={`/products#${id}`}
                className='group flex items-baseline justify-between gap-4 py-6 first:pt-0'
              >
                <div>
                  <h3 className='text-2xl font-medium tracking-tight group-hover:underline'>
                    {SITE[id].name}
                  </h3>
                  <p className='mt-2 text-muted-foreground'>{SITE[id].title}</p>
                </div>
                <ArrowRight
                  aria-hidden
                  className='size-5 shrink-0 text-primary'
                />
              </Link>
            ))}
          </div>
        </div>
        <div id='about' className='spread mt-8 border-t border-border pt-8'>
          <h2 className='site-heading'>Our company</h2>
          <div className='reading'>
            <p>
              We started Scattered-Systems with a question. Why should joining a
              project mean giving up your own way of working?
            </p>
            <Link href='/about' className='reading-link'>
              About Scattered-Systems{' '}
              <ArrowRight aria-hidden className='size-4' />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
