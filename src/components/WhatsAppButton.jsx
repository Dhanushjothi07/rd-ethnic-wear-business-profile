import { ArrowUp, MessageCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { buildWhatsAppUrl } from '../data/business';

/**
 * Reusable WhatsApp Enquiry Button.
 * Reads the central WhatsApp number from business.js.
 * If not configured yet, scrolls smoothly to the #contact enquiry composer.
 */
export function WhatsAppCTA({
  message = 'Hello RD Ethnic Wear, I would like to enquire about your saree collections.',
  label = 'Connect on WhatsApp',
  variant = 'primary',
  className = '',
  onFallbackClick,
}) {
  const url = buildWhatsAppUrl(message);

  const baseStyles =
    'inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-muted-rose cursor-pointer';

  const variants = {
    primary:
      'bg-charcoal text-ivory hover:bg-charcoal-soft px-6 py-3 text-sm tracking-wide shadow-sm',
    soft: 'bg-blush/80 text-charcoal hover:bg-blush px-5 py-2.5 text-sm tracking-wide border border-border-rose',
    outline:
      'border border-charcoal/25 text-charcoal hover:border-charcoal hover:bg-soft-pink/60 px-5 py-2.5 text-sm tracking-wide',
    compact:
      'bg-charcoal text-ivory hover:bg-charcoal-soft px-4 py-2 text-xs uppercase tracking-widest',
  };

  if (url) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={`${baseStyles} ${variants[variant]} ${className}`}
      >
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <a
      href="#contact"
      onClick={(e) => {
        if (onFallbackClick) {
          e.preventDefault();
          onFallbackClick(message);
        }
      }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      title="Compose your WhatsApp enquiry in the Contact section"
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}

/**
 * Floating WhatsApp + Back-to-Top action bar (mobile & desktop friendly).
 */
export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  const waUrl = buildWhatsAppUrl(
    'Hello RD Ethnic Wear, I scanned your profile and would love to know more about your sarees.'
  );

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 480);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      {showTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border-rose bg-ivory/95 text-charcoal shadow-sm backdrop-blur-sm transition hover:bg-soft-pink cursor-pointer"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </button>
      )}

      {waUrl ? (
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Enquire on WhatsApp"
          className="flex items-center gap-2 rounded-full bg-charcoal px-4 py-3 text-xs font-medium tracking-wider text-ivory uppercase shadow-md transition hover:bg-charcoal-soft"
        >
          <MessageCircle className="h-4 w-4 text-blush" aria-hidden="true" />
          <span className="hidden sm:inline">WhatsApp Enquiry</span>
        </a>
      ) : (
        <a
          href="#contact"
          aria-label="Enquire with RD Ethnic Wear"
          className="flex items-center gap-2 rounded-full bg-charcoal px-4 py-3 text-xs font-medium tracking-wider text-ivory uppercase shadow-md transition hover:bg-charcoal-soft"
        >
          <MessageCircle className="h-4 w-4 text-blush" aria-hidden="true" />
          <span className="hidden sm:inline">Enquire Now</span>
        </a>
      )}
    </div>
  );
}
