import { motion } from 'motion/react';
import { businessInfo } from '../data/business';

const HERITAGE_PILLARS = [
  {
    title: 'The Heritage of Handloom',
    body: 'Traditional handloom weaving is an art passed through generations. Each movement of the loom brings together threads, patterns and colours to create textiles that reflect India’s rich weaving heritage.',
  },
  {
    title: 'The Beauty of Traditional Sarees',
    body: 'Across festivals, weddings, family gatherings and cherished life milestones, a saree carries the warmth of cultural memory and timeless grace.',
  },
  {
    title: 'Tradition Meets Modern Elegance',
    body: 'Classic textile aesthetics continue to inspire contemporary ethnic fashion—allowing every woman to honour heritage while expressing her own effortless style.',
  },
];

export function BrandStory() {
  return (
    <section
      id="story"
      className="bg-ivory py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Brand Story & Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-muted-rose" aria-hidden="true" />
              <span className="text-xs font-medium tracking-[0.22em] text-muted-rose uppercase">
                Our Story · Estd. {businessInfo.establishedYear}
              </span>
            </div>

            <h2 className="heading-section font-medium text-charcoal">
              A Legacy Woven Through Tradition
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-charcoal-soft">
              <p>
                Established in {businessInfo.establishedYear}, RD Ethnic Wear
                celebrates the timeless beauty of Indian ethnic fashion and the
                rich heritage of traditional textiles.
              </p>
              <p>
                For generations, sarees have represented more than just
                clothing. They carry stories of culture, craftsmanship, family
                traditions and meaningful celebrations.
              </p>
              <p>
                Inspired by the artistry of traditional Indian weaving, RD
                Ethnic Wear appreciates the beauty of handloom sarees, intricate
                textile patterns, traditional weaving techniques and the
                timeless elegance of Indian attire.
              </p>
              <p>
                From the charm of traditional sarees to the elegance of
                contemporary ethnic collections, our aim is to bring together
                heritage, beauty and personal expression.
              </p>
              <p className="font-serif text-lg italic text-charcoal">
                Every saree offers an opportunity to celebrate tradition in your
                own beautiful way.
              </p>
            </div>
          </motion.div>

          {/* Right: Authentic Traditional Loom Photograph */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <figure className="mx-auto max-w-md lg:max-w-lg">
              <div className="overflow-hidden rounded-xl border border-border-rose bg-soft-pink/25 p-2 sm:p-3">
                <div className="aspect-[3/4] w-full overflow-hidden rounded-lg">
                  <img
                    src="/images/Catalogue/loom%20machine1.jpg"
                    alt="Traditional wooden handloom with artisan hands weaving a rich magenta and purple silk saree with gold zari borders"
                    loading="lazy"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>
              <figcaption className="mt-3 flex items-center justify-between px-1 text-xs tracking-wide text-charcoal-soft">
                <span className="font-serif italic text-sm text-charcoal">
                  Traditional Wooden Handloom &amp; Zari Craft
                </span>
                <span className="uppercase tracking-widest text-[11px] text-muted-rose">
                  Weaving Heritage
                </span>
              </figcaption>
            </figure>
          </motion.div>
        </div>

        {/* Heritage Pillars Row */}
        <div className="editorial-rule my-14 sm:my-16" />

        <div className="grid gap-8 md:grid-cols-3 lg:gap-10">
          {HERITAGE_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.title}
              className="rounded-xl border border-border-rose/80 bg-soft-pink/35 p-6 transition hover:bg-soft-pink/60"
            >
              <span className="font-serif text-sm italic text-muted-rose">
                0{idx + 1}
              </span>
              <h3 className="mt-2 font-serif text-xl font-medium text-charcoal">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-charcoal-soft">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
