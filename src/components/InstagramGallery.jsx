import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { businessInfo } from '../data/business';
import { galleryItems } from '../data/gallery';
import { InstagramIcon } from './Icons';

export function InstagramGallery() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const openItem = (idx) => setLightboxIndex(idx);
  const closeLightbox = () => setLightboxIndex(null);

  const showPrev = () =>
    setLightboxIndex((prev) =>
      prev === 0 ? galleryItems.length - 1 : prev - 1
    );
  const showNext = () =>
    setLightboxIndex((prev) =>
      prev === galleryItems.length - 1 ? 0 : prev + 1
    );

  // Keyboard navigation for custom lightweight React lightbox
  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex]);

  const [leadItem, ...supportingItems] = galleryItems;

  return (
    <section className="bg-ivory py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-muted-rose" aria-hidden="true" />
              <span className="text-xs font-medium tracking-[0.22em] text-muted-rose uppercase">
                {businessInfo.instagramHandle}
              </span>
            </div>
            <h2 className="heading-section font-medium text-charcoal">
              Follow Our Journey
            </h2>
          </div>

          <a
            href={businessInfo.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-full border border-charcoal/25 px-5 py-2.5 text-sm font-medium text-charcoal transition hover:border-charcoal hover:bg-soft-pink/60 sm:self-auto"
          >
            <InstagramIcon className="h-4 w-4 text-muted-rose" />
            <span>Follow Us on Instagram</span>
          </a>
        </div>

        {/* Asymmetrical Editorial Fashion Gallery */}
        <div className="mt-10 grid gap-4 lg:grid-cols-12 lg:gap-5">
          {leadItem && (
            <button
              type="button"
              onClick={() => openItem(0)}
              className="group relative aspect-[3/4] overflow-hidden rounded-xl border border-border-rose bg-soft-pink/25 text-left lg:col-span-5 lg:aspect-auto lg:min-h-[520px] cursor-pointer"
              aria-label={`Open ${leadItem.title} in gallery viewer`}
            >
              <img
                src={leadItem.image}
                alt={leadItem.alt}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/75 via-charcoal/20 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                <p className="font-serif text-lg font-medium text-ivory">
                  {leadItem.title}
                </p>
                <p className="text-xs text-ivory/85">{leadItem.caption}</p>
              </div>
            </button>
          )}

          <div className="grid grid-cols-2 gap-4 lg:col-span-7 lg:gap-5">
            {supportingItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => openItem(idx + 1)}
                className="group relative aspect-[4/5] overflow-hidden rounded-xl border border-border-rose bg-soft-pink/25 text-left cursor-pointer"
                aria-label={`Open ${item.title} in gallery viewer`}
              >
                <img
                  src={item.image}
                  srcSet={item.imageSrcSet}
                  sizes={item.imageSizes}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/75 via-charcoal/20 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <p className="font-serif text-base font-medium text-ivory">
                    {item.title}
                  </p>
                  <p className="text-xs text-ivory/85">{item.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Custom Lightweight React Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/85 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery Image Viewer"
          onClick={closeLightbox}
        >
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close gallery viewer"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-ivory/15 text-ivory transition hover:bg-ivory/25 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-ivory/15 text-ivory transition hover:bg-ivory/25 sm:left-6 cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <div
            className="max-w-4xl overflow-hidden rounded-xl bg-ivory shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={galleryItems[lightboxIndex].image}
              alt={galleryItems[lightboxIndex].alt}
              className="max-h-[75vh] w-full object-contain bg-charcoal/5"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-rose px-5 py-3.5">
              <div>
                <p className="font-serif text-lg font-medium text-charcoal">
                  {galleryItems[lightboxIndex].title}
                </p>
                <p className="text-xs text-charcoal-soft">
                  {galleryItems[lightboxIndex].caption}
                </p>
              </div>
              <span className="text-xs text-muted-rose">
                {lightboxIndex + 1} / {galleryItems.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            aria-label="Next image"
            className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-ivory/15 text-ivory transition hover:bg-ivory/25 sm:right-6 cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
