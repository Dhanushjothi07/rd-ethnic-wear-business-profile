import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { WhatsAppCTA } from './WhatsAppButton';

const CATALOGUE_SLIDES = [
  {
    id: 'cat-01',
    title: 'Emerald & Plum Zari Silk',
    subtitle: 'Contrast Border Drape',
    note: 'Rich emerald body paired with a deep plum pallu and traditional gold zari motifs.',
    image: '/images/Catalogue/Catalogue1.jpg',
    alt: 'Model draped in an emerald green and deep plum silk saree with gold zari pallu',
  },
  {
    id: 'cat-02',
    title: 'Midnight Navy Temple Silk',
    subtitle: 'Radial Pleated Craft',
    note: 'Lustrous navy weave framed by magenta-accented gold zari borders and classic buttis.',
    image: '/images/Catalogue/catalouge7.jpg',
    alt: 'Midnight navy silk saree fanned in radial pleats with gold zari border beside a brass diya',
  },
  {
    id: 'cat-03',
    title: 'Ivory & Antique Bronze Heritage',
    subtitle: 'Traditional Woven Pallu',
    note: 'Warm ivory drape adorned with delicate woven checks and an ornate heritage-motif pallu.',
    image: '/images/Catalogue/Catalogue4.jpg',
    alt: 'Ivory and antique brown traditional saree with woven border motifs',
  },
  {
    id: 'cat-04',
    title: 'Aubergine Paisley Butti Silk',
    subtitle: 'Floral Zari Border',
    note: 'Deep plum silk finished with gold paisley buttis and a finely detailed floral border.',
    image: '/images/Catalogue/catalouge8.jpg',
    alt: 'Deep aubergine silk saree with gold paisley buttis and floral zari border on carved wood',
  },
  {
    id: 'cat-05',
    title: 'Jewel-Tone Checked Silk Edit',
    subtitle: 'Curated Festive Palette',
    note: 'Vibrant checked weaves in crimson, royal blue, emerald, magenta, and coral with gold zari.',
    image: '/images/Catalogue/catalouge2-960.webp',
    imageSrcSet:
      '/images/Catalogue/catalouge2-480.webp 480w, /images/Catalogue/catalouge2-960.webp 960w',
    imageSizes: '(max-width: 640px) 92vw, 405px',
    alt: 'Folded collection of checked silk sarees in crimson, royal blue, emerald, magenta, and coral',
  },
];

export function CatalogueCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(null);

  const total = CATALOGUE_SLIDES.length;

  const goPrev = () => {
    setIsPaused(true);
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const goNext = () => {
    setIsPaused(true);
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  const goTo = (index) => {
    setIsPaused(true);
    setActiveIndex(index);
  };

  // Gentle autoplay that pauses on interaction or reduced-motion preference
  useEffect(() => {
    if (isPaused) return undefined;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
    }, 5200);

    return () => clearInterval(timer);
  }, [isPaused, total]);

  const handleTouchStart = (e) => {
    setIsPaused(true);
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
      } else {
        setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
      }
    }
    touchStartX.current = null;
  };

  const currentSlide = CATALOGUE_SLIDES[activeIndex];

  return (
    <section
      aria-label="Curated Saree Catalogue Carousel"
      className="bg-ivory py-14 sm:py-18 lg:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2.5 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-muted-rose" aria-hidden="true" />
              <span className="text-xs font-medium tracking-[0.22em] text-muted-rose uppercase">
                Curated Lookbook
              </span>
            </div>
            <h2 className="heading-section font-medium text-charcoal">
              The Saree Catalogue
            </h2>
          </div>

          <p className="text-xs tracking-[0.2em] text-charcoal-soft uppercase">
            0{activeIndex + 1} / 0{total}
          </p>
        </div>

        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative grid items-center gap-8 rounded-xl border border-border-rose/80 bg-soft-pink/25 p-4 sm:p-6 lg:grid-cols-12 lg:gap-12 lg:p-10"
        >
          {/* Large Saree Photography Frame */}
          <div className="relative lg:col-span-7">
            <div className="relative mx-auto aspect-[3/4] max-h-[540px] w-full max-w-md overflow-hidden rounded-lg border border-border-rose/70 bg-ivory lg:max-w-lg">
              {CATALOGUE_SLIDES.map((slide, idx) => (
                <img
                  key={slide.id}
                  src={slide.image}
                  srcSet={slide.imageSrcSet}
                  sizes={slide.imageSizes}
                  alt={slide.alt}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500 ${
                    idx === activeIndex
                      ? 'opacity-100'
                      : 'pointer-events-none opacity-0'
                  }`}
                />
              ))}
            </div>

            {/* Minimal Previous / Next Arrows */}
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous saree in catalogue"
              className="absolute left-2 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-border-rose bg-ivory/90 text-charcoal transition hover:bg-soft-pink sm:left-4 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next saree in catalogue"
              className="absolute right-2 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-border-rose bg-ivory/90 text-charcoal transition hover:bg-soft-pink sm:right-4 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Minimalist Editorial Details */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <span className="text-[11px] font-medium tracking-[0.22em] text-muted-rose uppercase">
                {currentSlide.subtitle}
              </span>
              <h3 className="mt-2 font-serif text-2xl font-medium text-charcoal sm:text-3xl">
                {currentSlide.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-charcoal-soft sm:text-base">
                {currentSlide.note}
              </p>

              <div className="mt-6">
                <WhatsAppCTA
                  label="Enquire About This Saree"
                  variant="outline"
                  message={`Hello RD Ethnic Wear, I am interested in "${currentSlide.title}" from your Saree Catalogue. Please share more details.`}
                />
              </div>
            </div>

            {/* Refined Pagination Indicators */}
            <div className="mt-8 flex items-center gap-2.5 border-t border-border-rose/70 pt-6">
              {CATALOGUE_SLIDES.map((slide, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => goTo(idx)}
                    aria-label={`View slide ${idx + 1}: ${slide.title}`}
                    aria-current={isCurrent ? 'true' : undefined}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      isCurrent
                        ? 'w-8 bg-charcoal'
                        : 'w-2.5 bg-muted-rose/75 hover:bg-muted-rose'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
