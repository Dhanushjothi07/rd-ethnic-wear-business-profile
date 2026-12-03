import { ArrowUpRight } from 'lucide-react';
import * as m from 'motion/react-m';
import { collections } from '../data/collections';
import { WhatsAppCTA } from './WhatsAppButton';

export function Collections({ onSelectCategory }) {
  const sorted = [...collections].sort((a, b) => a.order - b.order);

  const handleExplore = (categoryName) => {
    if (onSelectCategory) {
      onSelectCategory(categoryName);
    }
    document
      .getElementById('featured-products')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="collections"
      className="border-y border-border-rose/70 bg-soft-pink/40 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-muted-rose" aria-hidden="true" />
              <span className="text-xs font-medium tracking-[0.22em] text-muted-rose uppercase">
                Curated Categories
              </span>
            </div>
            <h2 className="heading-section font-medium text-charcoal">
              Explore Our Saree Collections
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-charcoal-soft">
            Thoughtfully curated drapes across silk, cotton, and traditional
            weaves—available for retail and wholesale enquiries.
          </p>
        </div>

        {/* Editorial Asymmetrical Image Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-12">
          {sorted.map((item, idx) => {
            // Asymmetrical spans for editorial rhythm
            const spanClass =
              idx === 0
                ? 'md:col-span-7'
                : idx === 1
                  ? 'md:col-span-5'
                  : 'md:col-span-6 lg:col-span-3';

            const aspectClass =
              idx === 0 || idx === 1 ? 'aspect-[16/11]' : 'aspect-[4/3]';

            return (
              <m.article
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: Math.min(idx * 0.06, 0.25) }}
                className={`${spanClass} group flex flex-col justify-between overflow-hidden rounded-2xl border border-border-rose bg-ivory transition hover:shadow-md`}
              >
                <div>
                  <div className={`${aspectClass} w-full overflow-hidden bg-soft-pink/50`}>
                    <img
                      src={item.image}
                      srcSet={item.imageSrcSet}
                      sizes={item.imageSizes}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      width={item.imageWidth || 800}
                      height={item.imageHeight || 600}
                    />
                  </div>

                  <div className="p-5 sm:p-6">
                    <p className="text-[11px] font-medium tracking-[0.18em] text-muted-rose uppercase">
                      {item.occasion}
                    </p>
                    <h3 className="mt-1.5 font-serif text-2xl font-medium text-charcoal">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-rose/70 px-5 py-3.5 sm:px-6">
                  <button
                    type="button"
                    onClick={() => handleExplore(item.name)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wider text-charcoal uppercase transition hover:text-muted-rose cursor-pointer"
                  >
                    <span>Explore Collection</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  <WhatsAppCTA
                    label="Enquire"
                    variant="soft"
                    className="!px-3.5 !py-1.5 !text-xs"
                    message={`Hello RD Ethnic Wear, I would like to explore your ${item.name} collection. Please share available designs.`}
                  />
                </div>
              </m.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
