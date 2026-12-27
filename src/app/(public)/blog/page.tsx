import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { SITE } from '@/lib/config';
import { ctaSecondary } from '@/components/site/cta';

export const metadata: Metadata = {
  title: SITE.journal.label,
  description: SITE.journal.description,
  robots: { index: false, follow: true },
};

/** Visible when this site is served without the Journal Worker. */
export default function Page() {
  return (
    <article>
      <h1 className='site-heading'>{SITE.journal.label}</h1>
      <p className='mt-6 max-w-prose text-lg text-muted-foreground'>
        {SITE.journal.fallback}
      </p>
      <Link href='/' className={`${ctaSecondary} mt-10`}>
        <ArrowLeft aria-hidden className='size-4' />
        Back home
      </Link>
    </article>
  );
}
