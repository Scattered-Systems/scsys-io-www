import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SITE } from '@/lib/config';

export function pageMetadata(
  path: string,
  title: string,
  description: string,
): Metadata {
  const images = [
    {
      url: '/opengraph-image',
      width: 1200,
      height: 630,
      alt: `${SITE.title} — ${SITE.hero.lines.join(' ')}`,
    },
  ];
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
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      creator: '@scsys_io',
      images,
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
