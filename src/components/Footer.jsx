import { MapPin, MessageCircle } from 'lucide-react';
import { getWhatsAppLink } from '../Config/whatsapp';
import { businessInfo } from '../data/business';
import { InstagramIcon } from './Icons';

const QUICK_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#story', label: 'Our Story' },
  { href: '#collections', label: 'Collections' },
  { href: '#craftsmanship', label: 'Craftsmanship' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
];

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const waUrl = getWhatsAppLink(
    'Hello RD Ethnic Wear, I would like to connect regarding your saree collections.'
  );

  return (
    <footer className="border-t border-border-rose bg-ivory text-charcoal">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Identity */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <img
                src="/logo/rd-ethnic-wear-logo-128.webp"
                alt="RD Ethnic Wear original logo"
                className="h-16 w-16 rounded-xl border border-border-rose object-contain bg-soft-pink/40 p-0.5"
                width="64"
                height="64"
                loading="lazy"
              />
              <div>
                <p className="font-serif text-2xl font-medium text-charcoal">
                  {businessInfo.brandName}
                </p>
                <p className="text-[11px] tracking-[0.2em] text-muted-rose uppercase">
                  {businessInfo.tagline} · Estd. {businessInfo.establishedYear}
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-charcoal-soft">
              Celebrating the timeless beauty of Indian ethnic fashion,
              traditional sarees, and graceful celebrations since{' '}
              {businessInfo.establishedYear}.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-muted-rose uppercase">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-charcoal-soft transition hover:text-charcoal"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Subtle Loom Signature */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-muted-rose uppercase">
              Connect
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-charcoal-soft">
              {businessInfo.address && (
                <li className="flex items-center gap-2.5">
                  <MapPin
                    className="h-4 w-4 shrink-0 text-muted-rose"
                    aria-hidden="true"
                  />
                  <span>{businessInfo.address}</span>
                </li>
              )}

              {businessInfo.instagramUrl && (
                <li>
                  <a
                    href={businessInfo.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-charcoal"
                  >
                    <InstagramIcon
                      className="h-4 w-4 shrink-0 text-muted-rose"
                    />
                    <span>{businessInfo.instagramHandle}</span>
                  </a>
                </li>
              )}

              <li>
                <a
                  href={waUrl || '#contact'}
                  target={waUrl ? '_blank' : undefined}
                  rel={waUrl ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center gap-2.5 hover:text-charcoal"
                >
                  <MessageCircle
                    className="h-4 w-4 shrink-0 text-muted-rose"
                    aria-hidden="true"
                  />
                  <span>WhatsApp Enquiry</span>
                </a>
              </li>
            </ul>

            {/* Subtle Loom Brand Signature */}
            <div className="mt-6 flex items-center gap-3 rounded-xl border border-border-rose/70 bg-soft-pink/35 px-3.5 py-2.5">
              <img
                src="/illustrations/traditional-loom.svg"
                alt=""
                aria-hidden="true"
                className="h-10 w-14 object-contain opacity-80"
                loading="lazy"
              />
              <span className="font-serif text-xs italic text-charcoal-soft">
                Inspired by India’s timeless weaving heritage
              </span>
            </div>
          </div>
        </div>

        <div className="editorial-rule my-8" />

        <div className="flex flex-col items-center justify-between gap-2 text-xs text-charcoal-soft sm:flex-row">
          <p>
            © {CURRENT_YEAR} {businessInfo.brandName}. All rights reserved.
          </p>
          <p className="tracking-wide">
            {businessInfo.tagline} · Est. {businessInfo.establishedYear}
          </p>
        </div>
      </div>
    </footer>
  );
}
