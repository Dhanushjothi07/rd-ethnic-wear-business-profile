
import { ArrowUp, MessageCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getWhatsAppLink } from '../Config/whatsapp';

/**
 * Reusable WhatsApp Enquiry Button.
 * Uses the server-side WhatsApp redirect API.
 * If unavailable or not configured, scrolls to the Contact section.
 */
export function WhatsAppCTA({
  message = 'Hello RD Ethnic Wear, I would like to enquire about your saree collections.',
  label = 'Connect on WhatsApp',
  variant = 'primary',
  className = '',
  onFallbackClick,
}) {
  const url = getWhatsAppLink(message);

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

  const handleFallback = (e) => {
    if (onFallbackClick) {
      e.preventDefault();
      onFallbackClick(message);
    }
  };

  return (
    <a
      href={url || '#contact'}
      target={url ? '_blank' : undefined}
      rel={url ? 'noopener noreferrer' : undefined}
      onClick={!url ? handleFallback : undefined}
      className={`${baseStyles} ${variants[variant] || variants.primary} ${className}`}
      title={
        url
          ? 'Connect with RD Ethnic Wear on WhatsApp'
          : 'Compose your enquiry in the Contact section'
      }
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}

/**
 * Floating WhatsApp + Back-to-Top action bar.
 * Uses the same server-side WhatsApp integration.
 */
export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  const message =
    'Hello RD Ethnic Wear, I scanned your profile and would love to know more about your sarees.';

  const waUrl = getWhatsAppLink(message);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 480);
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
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

      <a
        href={waUrl || '#contact'}
        target={waUrl ? '_blank' : undefined}
        rel={waUrl ? 'noopener noreferrer' : undefined}
        aria-label="Enquire on WhatsApp"
        className="flex items-center gap-2 rounded-full bg-charcoal px-4 py-3 text-xs font-medium tracking-wider text-ivory uppercase shadow-md transition hover:bg-charcoal-soft"
      >
        <MessageCircle className="h-4 w-4 text-blush" aria-hidden="true" />
        <span className="hidden sm:inline">
          {waUrl ? 'WhatsApp Enquiry' : 'Enquire Now'}
        </span>
      </a>
    </div>
  );
}
