import { Hero } from '@/components/site/hero';
import { Product } from '@/components/site/sections/product';
import { Ecosystem } from '@/components/site/sections/ecosystem';
import { About } from '@/components/site/sections/about';
import { Contact } from '@/components/site/sections/contact';

export default function Home() {
  return (
    <>
      <Hero />
      <Ecosystem />
      <Product id='proton' />
      <Product id='reaction' />
      <About />
      <Contact />
    </>
  );
}
