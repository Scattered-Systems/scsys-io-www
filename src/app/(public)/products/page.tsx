import { ArrowUpRight } from 'lucide-react';
import {
  ArticleIntro,
  ContinueReading,
  pageMetadata,
} from '@/components/site/article';
import { SITE } from '@/lib/config';

export const metadata = pageMetadata(
  '/products',
  'Proton and Reaction',
  'Explore the design goals for Proton, a personal workspace, and Reaction, a way for people to collaborate across their own spaces.',
);

function Product({
  id,
  children,
}: React.PropsWithChildren<{ id: 'proton' | 'reaction' }>) {
  const product = SITE[id];
  return (
    <section id={id} className='spread product'>
      <header>
        <h2 className='site-heading'>{product.name}</h2>
        <p className='mt-2 text-muted-foreground'>{product.title}</p>
      </header>
      <div className='reading'>
        <p className='product-lede'>{product.lede}</p>
        {children}
        <a href={product.cta.href} className='reading-link'>
          {product.cta.label}
          <ArrowUpRight aria-hidden className='size-4' />
        </a>
      </div>
    </section>
  );
}

export default function Products() {
  return (
    <article>
      <ArticleIntro title='Proton and Reaction'>
        Proton starts with the way you organize your own work. With Reaction,
        we’re exploring how to bring other people into a project.
      </ArticleIntro>
      <Product id='proton'>
        <p>
          A draft often starts with a handful of sources. You may know a passage
          by the page it was on, or remember a diagram because of the note you
          wrote next to it.
        </p>
        <p>
          Our vision for Proton is a workspace you can rearrange as you write.
          You might spread out your sources to compare them, then put all but
          one aside to focus on a paragraph.
        </p>
        <p>
          The test is what happens when you come back a week later. Can you see
          where you left off and why that passage mattered?
        </p>
      </Product>
      <Product id='reaction'>
        <p>
          A writer and an illustrator might be working on the same page. The
          writer needs to see how the page fits into a chapter. The illustrator
          wants to compare the drawing with others in the series.
        </p>
        <p>
          Our goal for Reaction is to make that shared page a point of
          connection between the two workspaces. The people involved should be
          able to decide what belongs to the project and what stays in their own
          space.
        </p>
        <p>
          The same question comes up across organizations. What does an editor
          need to see when a studio sends a page for review?
        </p>
      </Product>
      <ContinueReading href='/ecosystem'>
        See how the two fit together
      </ContinueReading>
    </article>
  );
}
