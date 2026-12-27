import type { ComponentProps } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { SITE } from '@/lib/config';

/** Horizontal lockups with transparent margins around the original artwork. */
export const ScsysLogo = ({ className, ...props }: ComponentProps<'span'>) => (
  <span className={cn('site-logo', className)} {...props}>
    {(['light', 'dark'] as const).map((theme) => (
      <Image
        key={theme}
        src={`/scsys-${theme}.svg`}
        alt={SITE.name}
        width={1000}
        height={352}
        loading='eager'
        unoptimized
        className={theme === 'light' ? 'dark:hidden' : 'hidden dark:block'}
      />
    ))}
  </span>
);
export default ScsysLogo;
