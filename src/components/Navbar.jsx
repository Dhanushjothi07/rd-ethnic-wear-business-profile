import { MapPin, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { businessInfo } from '../data/business';
import { InstagramIcon } from './Icons';
import { WhatsAppCTA } from './WhatsAppButton';

const LEFT_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'story', label: 'Our Story' },
  { id: 'collections', label: 'Collections' },
];

const RIGHT_LINKS = [
  { id: 'craftsmanship', label: 'Craftsmanship' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

const ALL_LINKS = [...LEFT_LINKS, ...RIGHT_LINKS];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const closeButtonRef = useRef(null);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track active section with IntersectionObserver
  useEffect(() => {
    const sections = ALL_LINKS.map((link) =>
      document.getElementById(link.id)
    ).filter(Boolean);

    if (sections.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // Accessible Escape key, body scroll lock & focus management for mobile drawer
  useEffect(() => {
    if (!menuOpen) return undefined;
    closeButtonRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  const renderDesktopLink = (link) => {
    const isActive = activeId === link.id;
    return (
      <li key={link.id}>
        <a
          href={`#${link.id}`}
          className={`relative whitespace-nowrap py-1.5 text-[11px] uppercase tracking-[0.2em] transition-colors ${
            isActive
              ? 'font-semibold text-charcoal'
              : 'font-normal text-charcoal-soft hover:text-charcoal'
          }`}
        >
          {link.label}
          {isActive && (
            <span
              aria-hidden="true"
              className="absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full bg-muted-rose"
            />
          )}
        </a>
      </li>
    );
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-border-rose/90 bg-ivory/95 backdrop-blur-md shadow-xs'
            : 'border-b border-border-rose/60 bg-ivory/95 backdrop-blur-sm'
        }`}
      >
      {/* Top Provenance Strip (inspired by reference top bar, using brand charcoal & ivory) */}
      <div className="bg-charcoal px-4 py-1.5 text-center text-[10px] tracking-[0.22em] text-ivory/95 uppercase sm:text-[11px]">
        <p className="truncate">
          {businessInfo.tagline} &nbsp;·&nbsp; Estd.{' '}
          {businessInfo.establishedYear} &nbsp;·&nbsp; Silk &amp; Cotton Sarees
        </p>
      </div>

      {/* Main Navigation Bar */}
      <nav
        aria-label="Primary Navigation"
        className="mx-auto max-w-7xl px-4 py-2.5 sm:px-6 lg:px-10 lg:py-3"
      >
        {/* Desktop Symmetrical Centered-Logo Layout */}
        <div className="hidden lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center">
          {/* Left Zone: Far-left utility icons + Left 3 Navigation Links */}
          <div className="flex items-center justify-between pr-6 xl:pr-10">
            <div className="flex items-center gap-3">
              {businessInfo.instagramUrl && (
                <a
                  href={businessInfo.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow ${businessInfo.brandName} on Instagram`}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-charcoal-soft transition hover:bg-soft-pink/70 hover:text-charcoal"
                >
                  <InstagramIcon className="h-4 w-4" />
                </a>
              )}
              <a
                href="#contact"
                aria-label="Location and Contact"
                title={businessInfo.address}
                className="flex h-8 w-8 items-center justify-center rounded-full text-charcoal-soft transition hover:bg-soft-pink/70 hover:text-charcoal"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <ul className="flex items-center gap-5 xl:gap-8">
              {LEFT_LINKS.map(renderDesktopLink)}
            </ul>
          </div>

          {/* Center Zone: Original RD Ethnic Wear Logo */}
          <a
            href="#home"
            aria-label={`${businessInfo.brandName} Home`}
            className="group flex flex-col items-center justify-center px-3 focus-visible:outline-2"
          >
            <div className="h-14 w-14 overflow-hidden rounded-full border border-border-rose/85 bg-soft-pink/35 p-0.5 transition-transform duration-300 group-hover:scale-[1.03]">
              <img
                src="/logo/rd-ethnic-wear-logo-128.webp"
                alt="RD Ethnic Wear original feather logo"
                className="h-full w-full rounded-full object-contain"
                width="56"
                height="56"
              />
            </div>
            <span className="mt-1 font-serif text-[11px] font-medium tracking-[0.26em] text-charcoal uppercase">
              RD Ethnic Wear
            </span>
          </a>

          {/* Right Zone: Right 3 Navigation Links + WhatsApp Enquiry CTA */}
          <div className="flex items-center justify-between pl-6 xl:pl-10">
            <ul className="flex items-center gap-5 xl:gap-8">
              {RIGHT_LINKS.map(renderDesktopLink)}
            </ul>

            <WhatsAppCTA
              label="WhatsApp Enquiry"
              variant="compact"
              className="shrink-0"
            />
          </div>
        </div>

        {/* Mobile & Tablet Compact Centered-Logo Layout */}
        <div className="flex items-center justify-between gap-2 lg:hidden">
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border-rose text-charcoal transition hover:bg-soft-pink cursor-pointer"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>

          <a
            href="#home"
            aria-label={`${businessInfo.brandName} Home`}
            className="flex min-w-0 items-center gap-2.5 focus-visible:outline-2"
          >
            <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full border border-border-rose/80 bg-soft-pink/35 p-0.5 sm:h-11 sm:w-11">
              <img
                src="/logo/rd-ethnic-wear-logo-128.webp"
                alt="RD Ethnic Wear original feather logo"
                className="h-full w-full rounded-full object-contain"
                width="44"
                height="44"
              />
            </div>
            <div className="flex min-w-0 flex-col">
              <span className="truncate font-serif text-base font-semibold tracking-wide text-charcoal sm:text-lg">
                RD Ethnic Wear
              </span>
              <span className="text-[9px] tracking-[0.2em] text-charcoal-soft uppercase">
                Estd. {businessInfo.establishedYear}
              </span>
            </div>
          </a>

          <WhatsAppCTA
            label="Enquire"
            variant="compact"
            className="shrink-0 !px-3 !py-2"
          />
        </div>
      </nav>
      </header>

      {/* Mobile & Tablet Navigation Drawer (rendered outside <header> so backdrop-blur never traps fixed positioning) */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-[60] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div
            className="fixed inset-0 bg-charcoal/50 backdrop-blur-xs"
            onClick={() => setMenuOpen(false)}
          />
          <div
            id="mobile-nav-drawer"
            className="fixed inset-y-0 left-0 flex h-dvh w-full max-w-xs flex-col justify-between overflow-y-auto bg-[#FFFDFC] p-6 shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between border-b border-border-rose pb-4">
                <div className="flex items-center gap-3">
                  <img
                    src="/logo/rd-ethnic-wear-logo-128.webp"
                    alt="RD Ethnic Wear"
                    className="h-10 w-10 rounded-full border border-border-rose/70 object-contain"
                    width="40"
                    height="40"
                  />
                  <span className="font-serif text-lg font-semibold text-charcoal">
                    RD Ethnic Wear
                  </span>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border-rose text-charcoal hover:bg-soft-pink cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <ul className="mt-6 space-y-1.5">
                {ALL_LINKS.map((link) => {
                  const isActive = activeId === link.id;
                  return (
                    <li key={link.id}>
                      <a
                        href={`#${link.id}`}
                        onClick={handleLinkClick}
                        className={`block rounded-lg px-3.5 py-2.5 text-sm uppercase tracking-[0.16em] transition ${
                          isActive
                            ? 'bg-soft-pink font-semibold text-charcoal'
                            : 'text-charcoal-soft hover:bg-soft-pink/50 hover:text-charcoal'
                        }`}
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="border-t border-border-rose pt-5">
              <p className="mb-3 text-[11px] tracking-[0.18em] text-charcoal-soft uppercase">
                {businessInfo.tagline}
              </p>
              <WhatsAppCTA
                label="Connect on WhatsApp"
                variant="primary"
                className="w-full"
                onFallbackClick={() => {
                  setMenuOpen(false);
                  document
                    .getElementById('contact')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
