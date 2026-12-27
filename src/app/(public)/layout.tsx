import type { PropsWithChildren } from 'react';

export default function Layout({ children }: PropsWithChildren) {
  return (
    <div className='site-container pt-32 pb-20 sm:pt-40 sm:pb-28'>
      {children}
    </div>
  );
}
