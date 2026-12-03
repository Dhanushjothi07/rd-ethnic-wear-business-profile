import * as m from 'motion/react-m';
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
          <m.div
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
                At RD Ethnic Wear, we believe that every saree carries a story —
                a story of tradition, craftsmanship, beauty and timeless
                elegance.
              </p>
              <p>
                Behind the art of traditional weaving are skilled artisans whose
                patience, precision and creativity transform simple threads into
                beautiful expressions of Indian heritage. From carefully
                preparing the yarn to weaving intricate patterns, delicate
                borders and graceful pallus, every detail reflects generations
                of knowledge, dedication and craftsmanship.
              </p>
              <p>
                The true beauty of a saree lies not only in its appearance but
                also in the details that bring it to life. The quality of its
                fabric, the consistency of its weave, the richness of its
                colours, the elegance of its borders and the finesse of its
                finishing all contribute to its character. Its texture, comfort
                and graceful drape make it more than just a garment — they make
                it a part of life&apos;s most cherished moments.
              </p>
              <p>
                We celebrate the artistry of traditional Indian textiles and
                honour the hands, skills and heritage behind every beautiful
                weave. With an appreciation for timeless designs and the enduring
                charm of ethnic fashion, RD Ethnic Wear brings together the
                beauty of tradition and the elegance of every generation.
              </p>
              <p className="pt-1 font-serif text-lg italic text-charcoal">
                RD Ethnic Wear — Tradition Woven in Elegance.
              </p>
            </div>
          </m.div>

          {/* Right: Editorial Loom & Craftsmanship Collage (3 supplied heritage photographs) */}
          <m.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="grid grid-cols-12 items-center gap-3 sm:gap-4">
              {/* Primary Loom Frame */}
              <figure className="col-span-7 overflow-hidden rounded-xl border border-border-rose bg-soft-pink/25 p-1.5 sm:p-2">
                <div className="aspect-[3/4] w-full overflow-hidden rounded-lg">
                  <img
                    src="/images/Catalogue/loom-machine1-735.webp"
                    srcSet="/images/Catalogue/loom-machine1-400.webp 400w, /images/Catalogue/loom-machine1-735.webp 735w"
                    sizes="(max-width: 1024px) 55vw, 340px"
                    alt="Traditional wooden handloom with artisan hands weaving a rich magenta and purple silk saree with gold zari borders"
                    loading="lazy"
                    decoding="async"
                    width="735"
                    height="985"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </figure>

              {/* Supporting Yarn Spinning & Zari Finishing Frames */}
              <div className="col-span-5 flex flex-col gap-3 sm:gap-4">
                <figure className="overflow-hidden rounded-xl border border-border-rose bg-soft-pink/25 p-1.5">
                  <div className="aspect-[4/5] w-full overflow-hidden rounded-lg">
                    <img
                      src="/images/Catalogue/loom4-800.webp"
                      srcSet="/images/Catalogue/loom4-400.webp 400w, /images/Catalogue/loom4-800.webp 800w"
                      sizes="(max-width: 1024px) 40vw, 240px"
                      alt="Artisan spinning natural yarn on a traditional wooden spinning wheel — Threads of heritage"
                      loading="lazy"
                      decoding="async"
                      width="800"
                      height="1000"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                </figure>

                <figure className="overflow-hidden rounded-xl border border-border-rose bg-soft-pink/25 p-1.5">
                  <div className="aspect-[4/5] w-full overflow-hidden rounded-lg">
                    <img
                      src="/images/Catalogue/loom-machine2-736.webp"
                      srcSet="/images/Catalogue/loom-machine2-400.webp 400w, /images/Catalogue/loom-machine2-736.webp 736w"
                      sizes="(max-width: 1024px) 40vw, 240px"
                      alt="Master weaver hand-finishing crimson floral gold zari saree borders — Woven with purpose"
                      loading="lazy"
                      decoding="async"
                      width="736"
                      height="1307"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                </figure>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between px-1 text-xs tracking-wide text-charcoal-soft">
              <span className="font-serif italic text-sm text-charcoal">
                From Yarn Preparation to Zari Border Craft
              </span>
              <span className="uppercase tracking-widest text-[11px] text-muted-rose">
                Weaving Heritage
              </span>
            </div>
          </m.div>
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
