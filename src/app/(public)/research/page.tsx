import { ArrowUpRight } from 'lucide-react';
import { ArticleIntro, pageMetadata } from '@/components/site/article';
import { SITE } from '@/lib/config';

export const metadata = pageMetadata(
  '/research',
  'Research questions',
  'How do people pick up unfinished work, share a draft, and make sense of a project later? Questions guiding the design of Proton and Reaction.',
);

export default function Research() {
  return (
    <article>
      <ArticleIntro title='Returning to a project'>
        What helps you pick up where you left off? That question guides how we
        think about personal workspaces and collaboration.
      </ArticleIntro>
      <div className='spread'>
        <aside className='max-w-64 text-muted-foreground'>
          <h2 className='text-lg font-medium text-foreground'>
            Research questions
          </h2>
          <p className='mt-3 text-base'>
            Think of the last project you put down for a few weeks. What did you
            look for first when you came back?
          </p>
        </aside>
        <div className='reading'>
          <h2>What marks your place?</h2>
          <p>
            An open book can tell you which page you were reading. A slip of
            paper between the pages might tell you why you stopped. You may have
            circled a sentence to check, or written down the name of someone to
            ask.
          </p>
          <p>
            For Proton, we’re interested in the small cues people leave for
            themselves. Which ones help you remember your next step? Which can
            you put away as soon as you start again?
          </p>
          <h2>What does a collaborator need?</h2>
          <p>
            Imagine sending a draft to a colleague. You know the introduction is
            rough and the last paragraph needs a second opinion. Unless you say
            so, your colleague might spend the afternoon editing the wrong end
            of the document.
          </p>
          <p>
            That gives us a question for Reaction. How could you show someone
            where you need their attention while keeping your own notes to
            yourself?
          </p>
          <h2>Tell us about your experience</h2>
          <p>
            A short description of a habit that works for you, or a moment when
            you lost your place, would help us understand how you work. Please
            leave out names, documents and confidential details.
          </p>
          <a className='reading-link' href={SITE.cta.href}>
            Write to Scattered-Systems{' '}
            <ArrowUpRight aria-hidden className='size-4' />
          </a>
        </div>
      </div>
    </article>
  );
}
