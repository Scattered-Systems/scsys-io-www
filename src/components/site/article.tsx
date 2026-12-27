import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SITE } from '@/lib/config';

export function pageMetadata(
  path: string,
  title: string,
  description: string,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE.name,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      creator: '@scsys_io',
    },
  };
}

export function ArticleIntro({
  title,
  children,
}: React.PropsWithChildren<{ title: string }>) {
  return (
    <header className='article-intro'>
      <h1 className='hero-title'>{title}</h1>
      <p>{children}</p>
    </header>
  );
}

export function ContinueReading({
  href,
  children,
}: React.PropsWithChildren<{ href: string }>) {
  return (
    <div className='mt-14 border-t border-foreground pt-5'>
      <Link href={href} className='reading-link'>
        {children}
        <ArrowRight aria-hidden className='size-4' />
      </Link>
    </div>
  );
}
