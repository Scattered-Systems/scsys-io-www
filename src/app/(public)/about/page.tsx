import Link from 'next/link';
import { ArticleIntro, pageMetadata } from '@/components/site/article';
import { SITE } from '@/lib/config';

export const metadata = pageMetadata(
  '/about',
  'About Scattered-Systems',
  'Why Joe McCain III founded Scattered-Systems, what guides our product design, and how to reach the company.',
);

export default function About() {
  return (
    <article>
      <ArticleIntro title='About us'>
        Joe McCain III founded Scattered-Systems to give people more say in how
        they work online.
      </ArticleIntro>
      <div className='spread'>
        <dl className='divide-y divide-border text-base'>
          {SITE.facts.map((fact) => (
            <div key={fact.label} className='py-4 first:pt-0'>
              <dt className='text-sm text-muted-foreground'>{fact.label}</dt>
              <dd className='mt-1 font-medium'>{fact.value}</dd>
            </div>
          ))}
        </dl>
        <div className='reading'>
          <h2>Why personal spaces matter</h2>
          <p>
            Look at two desks in the same studio. One has a row of notebooks
            sorted by date. The other has a single sheet of paper covered in
            sketches. Both arrangements tell you something about how the person
            at that desk thinks.
          </p>
          <p>
            Online, a team often settles on a single way to organize its work.
            That helps everyone find the final copy, but it can leave little
            room for the different ways people arrive there.
          </p>
          <p>
            That’s why we’re designing{' '}
            <Link href='/products'>Proton and Reaction</Link> together. We want
            people to be able to bring their work to a shared table and still
            have a desk of their own.
          </p>
          <h2>Write to us</h2>
          <p>
            We’d like to hear about the tools you use and what changes when
            someone else joins a project. For product questions or company
            inquiries, email <a href={SITE.cta.href}>{SITE.email}</a>.
          </p>
          <p>
            You can also find our public code on{' '}
            <a href={SITE.github.href}>GitHub</a> or visit the{' '}
            <a href={SITE.journal.href}>Journal</a> for company updates.
          </p>
        </div>
      </div>
    </article>
  );
}
