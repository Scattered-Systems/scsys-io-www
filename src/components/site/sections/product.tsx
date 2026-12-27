import { ArrowUpRight } from 'lucide-react';
import { SITE } from '@/lib/config';

export function Product({ id }: { id: 'proton' | 'reaction' }) {
  const product = SITE[id];
  return (
    <section id={id} className='site-container'>
      <div className='grid gap-5 border-b border-border py-12 md:grid-cols-[0.95fr_1.05fr] md:gap-6 md:py-16'>
        <h2 className='site-heading'>{product.name}</h2>
        <div>
          <h3 className='text-2xl font-medium tracking-tight'>
            {product.title}
          </h3>
          <p className='mt-4 max-w-[50ch] text-lg leading-relaxed text-muted-foreground'>
            {product.lede}
          </p>
          <a
            href={product.cta.href}
            className='site-link mt-4 inline-flex min-h-11 items-center gap-2'
          >
            {product.cta.label}
            <ArrowUpRight aria-hidden className='size-4' />
          </a>
        </div>
      </div>
    </section>
  );
}
