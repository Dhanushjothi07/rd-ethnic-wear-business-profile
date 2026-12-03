import { LazyMotion } from 'motion/react';
import { lazy, useEffect, useState } from 'react';
import { BrandStory } from './components/BrandStory';
import { Collections } from './components/Collections';
import { Hero } from './components/Hero';
import { LazySection } from './components/LazySection';
import { Navbar } from './components/Navbar';
import { FloatingActions } from './components/WhatsAppButton';

const loadFeatures = () =>
  import('./motionFeatures.js').then((mod) => mod.default);

const CatalogueCarousel = lazy(() =>
  import('./components/CatalogueCarousel').then((mod) => ({
    default: mod.CatalogueCarousel,
  }))
);
const FeaturedProducts = lazy(() =>
  import('./components/FeaturedProducts').then((mod) => ({
    default: mod.FeaturedProducts,
  }))
);
const Craftsmanship = lazy(() =>
  import('./components/Craftsmanship').then((mod) => ({
    default: mod.Craftsmanship,
  }))
);
const InstagramGallery = lazy(() =>
  import('./components/InstagramGallery').then((mod) => ({
    default: mod.InstagramGallery,
  }))
);
const ContactSection = lazy(() =>
  import('./components/ContactSection').then((mod) => ({
    default: mod.ContactSection,
  }))
);
const Footer = lazy(() =>
  import('./components/Footer').then((mod) => ({
    default: mod.Footer,
  }))
);

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Scroll to initial URL hash target once wrappers are mounted in the DOM
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash || hash.length <= 1) return;
    const target = document.getElementById(hash.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: 'auto' });
    }
  }, []);

  return (
    <LazyMotion strict features={loadFeatures}>
      <div className="min-h-screen bg-ivory text-charcoal">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-charcoal focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-ivory focus:shadow-md"
        >
          Skip to content
        </a>

        <Navbar />

        <main id="main-content">
          <Hero />
          <BrandStory />
          <Collections onSelectCategory={setSelectedCategory} />

          <LazySection fallbackClassName="min-h-[880px] bg-ivory lg:min-h-[780px]">
            <CatalogueCarousel />
          </LazySection>

          <LazySection
            id="featured-products"
            fallbackClassName="min-h-[2800px] border-t border-border-rose/60 bg-ivory sm:min-h-[1650px] lg:min-h-[920px]"
          >
            <FeaturedProducts
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />
          </LazySection>

          <LazySection
            id="craftsmanship"
            fallbackClassName="min-h-[1500px] blush-wash border-y border-border-rose/70 lg:min-h-[980px]"
          >
            <Craftsmanship />
          </LazySection>

          <LazySection
            id="gallery"
            fallbackClassName="min-h-[1150px] bg-ivory lg:min-h-[1060px]"
          >
            <InstagramGallery />
          </LazySection>

          <LazySection
            id="contact"
            fallbackClassName="min-h-[1300px] border-t border-border-rose/70 bg-soft-pink/45 lg:min-h-[780px]"
          >
            <ContactSection />
          </LazySection>
        </main>

        <LazySection fallbackClassName="min-h-[660px] border-t border-border-rose bg-ivory md:min-h-[400px]">
          <Footer />
        </LazySection>

        <FloatingActions />
      </div>
    </LazyMotion>
  );
}
