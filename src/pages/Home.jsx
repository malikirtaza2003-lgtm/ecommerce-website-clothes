import Hero from '../sections/Hero';
import ProductShowcase from '../sections/ProductShowcase';
import FeaturedProducts from '../sections/FeaturedProducts';
import Collections from '../sections/Collections';
import BrandStory from '../sections/BrandStory';
import ScrollStory from '../sections/ScrollStory';
import Testimonials from '../sections/Testimonials';
import CTA from '../sections/CTA';

export default function Home() {
  return (
    <>
      <Hero />
      <ProductShowcase />
      <FeaturedProducts />
      <Collections />
      <BrandStory />
      <ScrollStory />
      <Testimonials />
      <CTA />
    </>
  );
}
