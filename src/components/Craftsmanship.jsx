import { motion } from 'motion/react';

const STORYTELLING_THEMES = [
  {
    number: '01',
    title: 'Threads of Tradition',
    copy: 'Behind every traditional textile lies a beautiful story of culture, creativity and craftsmanship. The art of weaving connects generations through patterns, colours and techniques.',
  },
  {
    number: '02',
    title: 'An Expression of Identity',
    copy: 'A saree is more than an outfit. It can represent personal identity, cultural roots, family traditions and the beauty of individuality.',
  },
  {
    number: '03',
    title: 'Moments That Become Memories',
    copy: 'From festive celebrations to weddings and family occasions, sarees often become part of the moments we cherish for a lifetime.',
  },
  {
    number: '04',
    title: 'The Beauty of Detail',
    copy: 'Intricate borders, beautiful patterns, rich textures and carefully coordinated colours make every saree visually distinctive.',
  },
  {
    number: '05',
    title: 'Tradition for Every Generation',
    copy: 'Timeless ethnic fashion brings together the elegance of tradition and the confidence of modern women.',
  },
];

export function Craftsmanship() {
  return (
    <section
      id="craftsmanship"
      className="blush-wash border-y border-border-rose/70 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Editorial Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-medium tracking-[0.24em] text-muted-rose uppercase">
            Craftsmanship &amp; Cultural Resonance
          </span>
          <h2 className="heading-section mt-3 font-medium text-charcoal">
            Every Saree Tells a Story
          </h2>
          <p className="mt-4 text-base leading-relaxed text-charcoal-soft">
            More than a garment, a traditional Indian saree is a living
            expression of artistry, memory, and personal grace.
          </p>
        </div>

        {/* Magazine-style Split Feature */}
        <div className="mt-12 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Editorial Visuals */}
          <div className="space-y-4 lg:sticky lg:top-24 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-border-rose bg-ivory shadow-sm">
              <div className="aspect-[16/11] w-full overflow-hidden">
                <img
                  src="/images/heritage/handloom-studio.webp"
                  alt="Traditional wooden handlooms with colourful warp threads and yarn cones"
                  loading="lazy"
                  className="h-full w-full object-cover"
                  width="1000"
                  height="561"
                />
              </div>
              <div className="border-t border-border-rose/70 px-5 py-3.5">
                <p className="font-serif text-base italic text-charcoal">
                  The quiet rhythm of wooden looms &amp; dyed threads
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="overflow-hidden rounded-xl border border-border-rose bg-ivory">
                <img
                  src="/images/collections/traditional-sarees.webp"
                  alt="Close-up of ivory and gold kasavu saree border"
                  loading="lazy"
                  className="aspect-square w-full object-cover"
                  width="400"
                  height="400"
                />
              </div>
              <div className="overflow-hidden rounded-xl border border-border-rose bg-ivory">
                <img
                  src="/images/collections/special-occasion-sarees.webp"
                  alt="Curated sarees in coral, ivory, plum, and olive with zari borders"
                  loading="lazy"
                  className="aspect-square w-full object-cover"
                  width="400"
                  height="400"
                />
              </div>
            </div>
          </div>

          {/* Right 5 Storytelling Blocks */}
          <div className="space-y-5 lg:col-span-7">
            {STORYTELLING_THEMES.map((theme, idx) => (
              <motion.article
                key={theme.number}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="rounded-2xl border border-border-rose/80 bg-ivory/90 p-6 sm:p-7 transition hover:border-muted-rose/70"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-serif text-2xl italic text-champagne">
                    {theme.number}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl font-medium text-charcoal sm:text-2xl">
                      {theme.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal-soft sm:text-base">
                      {theme.copy}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
