import { ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { businessInfo } from '../data/business';
import { WhatsAppCTA } from './WhatsAppButton';

export function Hero() {
  return (
    <section
      id="home"
      className="blush-wash relative overflow-hidden border-b border-border-rose/70"
    >
      {/* Subtle decorative feather-inspired hairline arc */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-8 h-96 w-96 rounded-full border border-muted-rose/20"
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-10 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border-rose bg-ivory/85 px-3.5 py-1.5 text-xs tracking-[0.18em] text-charcoal-soft uppercase">
              <Sparkles
                className="h-3.5 w-3.5 text-champagne"
                aria-hidden="true"
              />
              <span>
                Est. {businessInfo.establishedYear} · {businessInfo.address}
              </span>
            </div>

            <h1 className="heading-display font-medium text-charcoal">
              Tradition Woven
              <span className="block font-serif italic font-normal text-charcoal/90">
                in Elegance
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-charcoal-soft sm:text-lg">
              Discover timeless sarees that celebrate the beauty of Indian
              tradition and the elegance of every woman.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#collections"
                className="inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-3 text-sm font-medium tracking-wide text-ivory shadow-sm transition hover:bg-charcoal-soft"
              >
                <span>Explore Our Collections</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <WhatsAppCTA
                label="Connect on WhatsApp"
                variant="outline"
                message="Hello RD Ethnic Wear, I scanned your digital business profile and would like to explore your saree collections."
              />
            </div>

            {/* Subtle Brand Stationery Signature */}
            <div className="mt-10 flex items-center gap-4 border-t border-border-rose/80 pt-6">
              <img
                src="/logo/rd-ethnic-wear-logo.webp"
                alt="RD Ethnic Wear Official Crest"
                className="h-14 w-14 rounded-lg border border-border-rose/70 object-contain bg-soft-pink/40 p-0.5"
                width="56"
                height="56"
              />
              <div>
                <p className="font-serif text-base font-medium text-charcoal">
                  Silk &amp; Cotton Sarees
                </p>
                <p className="text-xs tracking-wide text-charcoal-soft">
                  Retail &amp; Wholesale Enquiries Welcome · Direct WhatsApp
                  Assistance
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Asymmetrical Editorial Photography */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <div className="relative grid grid-cols-12 gap-3 sm:gap-4">
              {/* Main Hero Saree Stack */}
              <div className="col-span-7 overflow-hidden rounded-2xl border border-border-rose bg-ivory shadow-sm">
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src="/images/Catalogue/Catalouge9.jpg"
                    alt="Crimson traditional saree draped along sandstone stairs — Rich because woven with blessings"
                    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                    loading="eager"
                    fetchPriority="high"
                    width="735"
                    height="919"
                  />
                </div>
              </div>

              {/* Supporting Zari Pallu & Editorial Note */}
              <div className="col-span-5 flex flex-col justify-between gap-3 sm:gap-4">
                <div className="overflow-hidden rounded-2xl border border-border-rose bg-ivory shadow-sm">
                  <div className="aspect-[4/4.6] w-full overflow-hidden">
                    <img
                      src="/images/collections/festive-sarees.webp"
                      alt="Coral saree with ornate gold zari pallu and woven basket"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                      loading="eager"
                      width="900"
                      height="900"
                    />
                  </div>
                </div>

                <div className="rounded-2xl border border-border-rose bg-soft-pink/75 p-4 sm:p-5">
                  <p className="text-[11px] font-medium tracking-[0.2em] text-muted-rose uppercase">
                    Curated Heritage
                  </p>
                  <p className="mt-1 font-serif text-base leading-snug text-charcoal sm:text-lg">
                    Crafted for weddings, festivals &amp; timeless everyday
                    grace.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
