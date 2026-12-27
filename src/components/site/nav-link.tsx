import type { ComponentProps } from 'react';
import Link from 'next/link';
import { SITE, type NavLink } from '@/lib/config';

type Props = Pick<
  ComponentProps<'a'>,
  'aria-current' | 'className' | 'onClick'
> & {
  link: NavLink;
};

export function SiteNavLink({ link, ...props }: Props) {
  // The Journal is served by a separate application on the same origin.
  const NavigationLink = link.href === SITE.journal.href ? 'a' : Link;

  return (
    <NavigationLink href={link.href} {...props}>
      {link.label}
    </NavigationLink>
  );
}
