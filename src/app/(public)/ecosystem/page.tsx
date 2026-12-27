import Link from 'next/link';
import {
  ArticleIntro,
  ContinueReading,
  pageMetadata,
} from '@/components/site/article';
import { MapSheet } from '@/components/site/hero/field';

export const metadata = pageMetadata(
  '/ecosystem',
  'The ecosystem',
  'Follow a field guide from a notebook to a shared draft. See how personal workspaces could fit together in the Scattered-Systems ecosystem.',
);

export default function Ecosystem() {
  return (
    <article>
      <ArticleIntro title='One guide, two ways to work'>
        Imagine you’re writing a field guide with a friend. You think in
        chapters. She thinks in places. Which of you has to reorganize
        everything?
      </ArticleIntro>
      <div className='spread'>
        <figure className='max-w-64'>
          <svg viewBox='-2 -2 208 200' aria-hidden='true' className='w-full'>
            <MapSheet />
          </svg>
          <figcaption className='mt-5 text-sm leading-relaxed text-muted-foreground'>
            The same bend in the trail belongs in your chapter on water and on
            your friend’s map of the valley.
          </figcaption>
        </figure>
        <div className='reading'>
          <h2>Start with what you know</h2>
          <p>
            Back from a walk, you spread out a pencil sketch, a map and a few
            pages of notes. One detail catches your eye. A stream marked on the
            map was dry when you crossed it.
          </p>
          <p>
            That observation belongs beside the paragraph you’re writing about
            seasonal streams. You want the sketch nearby, too. That arrangement
            is the starting point for{' '}
            <Link href='/products#proton'>Proton</Link>, our idea for a personal
            workspace.
          </p>
          <h2>Bring in another perspective</h2>
          <p>
            Your friend photographed the same crossing in spring. Her pictures
            are grouped by trail, and she can find that bend in seconds. Moving
            everything into your chapter folders would make her work harder to
            find.
          </p>
          <p>
            Our idea for <Link href='/products#reaction'>Reaction</Link> is that
            you could share the photograph and keep both arrangements. You’d
            find it in the chapter on water. She’d find it on the trail map.
          </p>
          <h2>Keep the connection</h2>
          <p>
            Now a reader can see the crossing in two seasons. You each know
            where the evidence came from, and you each have a place to start
            when it’s time to revise the guide.
          </p>
          <p>
            That’s what we mean by an ecosystem. A project can connect people
            without asking everyone to think about it the same way.
          </p>
          <ContinueReading href='/products'>
            Explore Proton and Reaction
          </ContinueReading>
        </div>
      </div>
    </article>
  );
}
