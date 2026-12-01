/**
 * Central Business Configuration for RD Ethnic Wear
 * -------------------------------------------------
 * Update contact details, WhatsApp number, address, and social links here.
 * Leave unverified fields as null — the UI will handle them gracefully
 * without displaying fabricated contact details.
 */

export const businessInfo = {
  brandName: 'RD Ethnic Wear',
  shortName: 'RD',
  establishedYear: '2015',
  tagline: 'Tradition Woven in Elegance',
  founder: 'Ramesh',

  /**
   * International format without '+' or spaces (e.g., '919876543210').
   * Note: Update with the verified business WhatsApp number before going live.
   */
  whatsappNumber: null,

  /**
   * Display phone number (e.g., '+91 98765 43210').
   * Leave null until verified.
   */
  phoneNumber: null,

  instagramHandle: '@rd_ethnicwear',
  instagramUrl: 'https://www.instagram.com/rd_ethnicwear/',

  // Verified city/state from brand stationery; add full street address when ready.
  address: 'Dindigul, Tamil Nadu, India',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Dindigul%2C+Tamil+Nadu%2C+India',

  businessHours: null,
  websiteUrl: null,
};

/**
 * Generates a properly encoded WhatsApp click-to-chat URL.
 * Returns null if whatsappNumber is not yet configured.
 */
export function buildWhatsAppUrl(message) {
  if (!businessInfo.whatsappNumber) return null;
  const cleanNumber = String(businessInfo.whatsappNumber).replace(/\D/g, '');
  if (!cleanNumber) return null;
  const encoded = encodeURIComponent(
    message ||
      'Hello RD Ethnic Wear, I would like to explore your saree collections.'
  );
  return `https://wa.me/${cleanNumber}?text=${encoded}`;
}
