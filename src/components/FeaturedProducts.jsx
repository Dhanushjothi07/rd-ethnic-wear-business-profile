import { Eye, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { products } from '../data/products';
import { WhatsAppCTA } from './WhatsAppButton';

export function FeaturedProducts({ selectedCategory, onSelectCategory }) {
  const [activeProduct, setActiveProduct] = useState(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.category)));
    return ['All', ...unique];
  }, []);

  const filteredProducts = useMemo(() => {
    if (!selectedCategory || selectedCategory === 'All') {
      return products;
    }
    const matches = products.filter((p) => p.category === selectedCategory);
    return matches.length > 0 ? matches : products;
  }, [selectedCategory]);

  // Close modal on Escape
  useEffect(() => {
    if (!activeProduct) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProduct(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProduct]);

  return (
    <section
      id="featured-products"
      className="border-t border-border-rose/60 bg-ivory py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header + Filter Pills */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-muted-rose" aria-hidden="true" />
              <span className="text-xs font-medium tracking-[0.22em] text-muted-rose uppercase">
                Featured Showcase
              </span>
            </div>
            <h2 className="heading-section font-medium text-charcoal">
              Signature Sarees
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-charcoal-soft">
              Explore highlights from our heritage saree showcase. Select any
              piece to view it closely or send a direct WhatsApp enquiry.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter sarees by category"
          >
            {categories.map((cat) => {
              const isSelected = (selectedCategory || 'All') === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectCategory(cat)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium tracking-wide transition cursor-pointer ${
                    isSelected
                      ? 'bg-charcoal text-ivory'
                      : 'border border-border-rose bg-soft-pink/40 text-charcoal-soft hover:bg-soft-pink hover:text-charcoal'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Saree Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="group flex flex-col justify-between overflow-hidden rounded-xl border border-border-rose/85 bg-ivory transition hover:border-muted-rose/70"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setActiveProduct(product)}
                  className="relative block aspect-[3/4] w-full overflow-hidden bg-soft-pink/30 text-left cursor-pointer"
                  aria-label={`View details for ${product.name}`}
                >
                  <img
                    src={product.image}
                    alt={product.alt || product.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                    width="600"
                    height="800"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-border-rose/70 bg-ivory/92 px-3 py-1 text-[11px] font-medium text-charcoal">
                    <Eye className="h-3 w-3" aria-hidden="true" />
                    View
                  </span>
                </button>

                <div className="p-5">
                  <div className="flex items-center justify-between gap-2 text-[11px] tracking-[0.18em] text-muted-rose uppercase">
                    <span>{product.category}</span>
                    <span>{product.id}</span>
                  </div>

                  <h3 className="mt-1.5 font-serif text-xl font-medium text-charcoal">
                    {product.name}
                  </h3>

                  {product.description && (
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-charcoal-soft">
                      {product.description}
                    </p>
                  )}

                  <div className="mt-3 space-y-1 border-t border-border-rose/60 pt-3 text-xs text-charcoal-soft">
                    <p className="font-medium text-charcoal">
                      {product.price ? product.price : 'Price on Enquiry'}
                    </p>
                    {product.fabric && <p>Fabric: {product.fabric}</p>}
                    {product.availability && (
                      <p>Availability: {product.availability}</p>
                    )}
                  </div>
                </div>
              </div>

              <div className="px-5 pb-5">
                <WhatsAppCTA
                  label="Enquire on WhatsApp"
                  variant="soft"
                  className="w-full"
                  message={`Hello RD Ethnic Wear, I am interested in ${product.name} (${product.id}). Please share more details and availability.`}
                />
              </div>
            </article>
          ))}
        </div>

        <p className="mt-7 text-center text-xs text-charcoal-soft">
          Connect with us on WhatsApp for full-length drape views, colour
          variations, and current availability.
        </p>
      </div>

      {/* Product Detail Modal */}
      {activeProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-product-title"
          onClick={() => setActiveProduct(null)}
        >
          <div
            className="relative grid max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-border-rose bg-ivory shadow-xl md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProduct(null)}
              aria-label="Close product details"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-border-rose bg-ivory/95 text-charcoal hover:bg-soft-pink cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="aspect-[3/4] w-full overflow-hidden bg-soft-pink/30 md:col-span-6 md:aspect-auto">
              <img
                src={activeProduct.image}
                alt={activeProduct.alt || activeProduct.name}
                className="h-full w-full object-cover object-center"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
              <div>
                <p className="text-xs font-medium tracking-[0.2em] text-muted-rose uppercase">
                  {activeProduct.category} · {activeProduct.id}
                </p>
                <h3
                  id="modal-product-title"
                  className="mt-2 font-serif text-2xl font-medium text-charcoal sm:text-3xl"
                >
                  {activeProduct.name}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-charcoal-soft">
                  {activeProduct.description}
                </p>

                <dl className="mt-6 space-y-2.5 border-y border-border-rose/70 py-4 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-charcoal-soft">Pricing</dt>
                    <dd className="font-medium text-charcoal">
                      {activeProduct.price || 'Available on Enquiry'}
                    </dd>
                  </div>
                  {activeProduct.fabric && (
                    <div className="flex justify-between gap-4">
                      <dt className="text-charcoal-soft">Fabric</dt>
                      <dd className="font-medium text-charcoal">
                        {activeProduct.fabric}
                      </dd>
                    </div>
                  )}
                  <div className="flex justify-between gap-4">
                    <dt className="text-charcoal-soft">Availability</dt>
                    <dd className="font-medium text-charcoal">
                      {activeProduct.availability || 'Confirm via WhatsApp'}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 space-y-2.5">
                <WhatsAppCTA
                  label="Enquire on WhatsApp"
                  variant="primary"
                  className="w-full"
                  message={`Hello RD Ethnic Wear, I am interested in this saree: ${activeProduct.name} (${activeProduct.id}). Please share more details and availability.`}
                  onFallbackClick={() => {
                    setActiveProduct(null);
                    document
                      .getElementById('contact')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                />
                <p className="text-center text-[11px] text-charcoal-soft">
                  Direct personal assistance for retail &amp; wholesale orders.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
