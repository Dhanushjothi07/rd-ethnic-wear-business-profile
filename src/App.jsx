import { useState } from 'react';
import { BrandStory } from './components/BrandStory';
import { CatalogueCarousel } from './components/CatalogueCarousel';
import { Collections } from './components/Collections';
import { ContactSection } from './components/ContactSection';
import { Craftsmanship } from './components/Craftsmanship';
import { FeaturedProducts } from './components/FeaturedProducts';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { InstagramGallery } from './components/InstagramGallery';
import { Navbar } from './components/Navbar';
import { FloatingActions } from './components/WhatsAppButton';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  return (
    <div className="min-h-screen bg-ivory text-charcoal">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-charcoal focus:px-4 focus:py-2 focus:text-xs focus:text-ivory"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <BrandStory />
        <Collections onSelectCategory={setSelectedCategory} />
        <CatalogueCarousel />
        <FeaturedProducts
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
        <Craftsmanship />
        <InstagramGallery />
        <ContactSection />
      </main>

      <Footer />
      <FloatingActions />
    </div>
  );
}
