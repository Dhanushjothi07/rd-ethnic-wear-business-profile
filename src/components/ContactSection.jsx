import {
  Check,
  Clock,
  Copy,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { useRef, useState } from 'react';
import { getWhatsAppLink } from '../Config/whatsapp';
import { businessInfo } from '../data/business';
import { collections } from '../data/collections';
import { InstagramIcon } from './Icons';

export function ContactSection() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    category: collections[0]?.name || 'Silk Sarees',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [statusNotice, setStatusNotice] = useState(null);
  const [preparedMessage, setPreparedMessage] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isSubmittingRef = useRef(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.phone.trim()) {
      nextErrors.phone = 'Please enter your phone or WhatsApp number.';
    } else if (form.phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid contact number.';
    }
    if (!form.message.trim()) {
      nextErrors.message = 'Please share what saree or occasion you have in mind.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmittingRef.current || isSubmitting) return;
    isSubmittingRef.current = true;
    setStatusNotice(null);
    setWhatsappUrl('');
    if (!validate()) {
      isSubmittingRef.current = false;
      return;
    }

    const formatted = [
      `Hello ${businessInfo.brandName},`,
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Collection of Interest: ${form.category}`,
      `Enquiry: ${form.message.trim()}`,
    ].join('\n');

    setPreparedMessage(formatted);
    setIsSubmitting(true);

    // Open blank tab synchronously before async fetch to avoid popup blockers
    const whatsappWindow = window.open('', '_blank');
    if (whatsappWindow) {
      whatsappWindow.opener = null;
    }

    try {
      const response = await fetch('/api/whatsapp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: formatted }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.url) {
        throw new Error(
          data?.error || 'Unable to connect to WhatsApp right now.'
        );
      }

      setWhatsappUrl(data.url);

      if (whatsappWindow && !whatsappWindow.closed) {
        whatsappWindow.location.href = data.url;
        setStatusNotice({
          type: 'whatsapp-opened',
          text: 'WhatsApp has been opened with your prefilled enquiry. Please tap Send inside WhatsApp to complete your enquiry.',
        });
      } else {
        setStatusNotice({
          type: 'whatsapp-ready',
          text: 'Your WhatsApp enquiry is ready. Please click Open WhatsApp below to continue in a new tab.',
        });
      }
    } catch (err) {
      if (whatsappWindow && !whatsappWindow.closed) {
        whatsappWindow.close();
      }
      setWhatsappUrl('');
      setStatusNotice({
        type: 'error',
        text:
          err?.message ||
          'Unable to open WhatsApp automatically. Please copy your enquiry message below to send it directly.',
      });
    } finally {
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleCopy = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const directWaUrl = getWhatsAppLink(
    'Hello RD Ethnic Wear, I would like to connect regarding your saree collections.'
  );

  return (
    <section
      className="border-t border-border-rose/70 bg-soft-pink/45 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Brand Contact Information */}
          <div className="lg:col-span-5">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-muted-rose" aria-hidden="true" />
              <span className="text-xs font-medium tracking-[0.22em] text-muted-rose uppercase">
                Connect With Us
              </span>
            </div>

            <h2 className="heading-section font-medium text-charcoal">
              Let’s Find Your Perfect Saree
            </h2>

            <p className="mt-4 text-base leading-relaxed text-charcoal-soft">
              Have something special in mind? Connect with us and discover a
              collection that speaks to your style.
            </p>

            {/* Verified Business Details */}
            <div className="mt-8 space-y-5 rounded-2xl border border-border-rose bg-ivory p-6">
              {businessInfo.founder && (
                <div className="border-b border-border-rose/60 pb-4">
                  <p className="text-[11px] font-medium tracking-[0.2em] text-muted-rose uppercase">
                    Founder
                  </p>
                  <p className="mt-1 font-serif text-xl font-medium text-charcoal">
                    {businessInfo.founder}
                  </p>
                </div>
              )}

              {businessInfo.address && (
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-muted-rose"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-medium text-charcoal">
                      {businessInfo.address}
                    </p>
                    {businessInfo.googleMapsUrl && (
                      <a
                        href={businessInfo.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-block text-xs font-medium text-muted-rose underline underline-offset-4 hover:text-charcoal"
                      >
                        View on Google Maps
                      </a>
                    )}
                  </div>
                </div>
              )}

              {businessInfo.phoneNumber && (
                <div className="flex items-start gap-3.5">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-muted-rose"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-charcoal-soft">Phone</p>
                    <a
                      href={`tel:${businessInfo.phoneNumber.replace(/\s+/g, '')}`}
                      className="text-sm font-medium text-charcoal hover:underline"
                    >
                      {businessInfo.phoneNumber}
                    </a>
                  </div>
                </div>
              )}

              {businessInfo.instagramUrl && (
                <div className="flex items-start gap-3.5">
                  <InstagramIcon
                    className="mt-0.5 h-4 w-4 shrink-0 text-muted-rose"
                  />
                  <div>
                    <p className="text-xs text-charcoal-soft">Instagram</p>
                    <a
                      href={businessInfo.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-charcoal hover:underline"
                    >
                      {businessInfo.instagramHandle || '@rd_ethnicwear'}
                    </a>
                  </div>
                </div>
              )}

              {businessInfo.businessHours && (
                <div className="flex items-start gap-3.5">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-muted-rose"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-charcoal-soft">Hours</p>
                    <p className="text-sm font-medium text-charcoal">
                      {businessInfo.businessHours}
                    </p>
                  </div>
                </div>
              )}

              {directWaUrl && (
                <a
                  href={directWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-charcoal px-5 py-2.5 text-sm font-medium text-ivory transition hover:bg-charcoal-soft"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Chat Directly on WhatsApp</span>
                </a>
              )}
            </div>
          </div>

          {/* Right: WhatsApp Enquiry Composer Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-border-rose bg-ivory p-6 sm:p-8 shadow-xs"
            >
              <h3 className="font-serif text-2xl font-medium text-charcoal">
                Send an Enquiry
              </h3>
              <p className="mt-1 text-xs text-charcoal-soft">
                Fill in your details below to compose a direct WhatsApp enquiry.
              </p>
              <p className="mt-2 text-xs leading-relaxed text-charcoal-soft">
                Your details are included in your pre-filled WhatsApp enquiry.
                Review the message before tapping Send. Please avoid sharing
                sensitive personal information.
              </p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-xs font-medium tracking-wide text-charcoal uppercase"
                  >
                    Your Name <span className="text-muted-rose">*</span>
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Enter your full name"
                    className="mt-1.5 w-full rounded-lg border border-border-rose bg-ivory px-3.5 py-2.5 text-sm text-charcoal placeholder:text-charcoal-soft/50 focus:border-muted-rose focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-rose-700" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-xs font-medium tracking-wide text-charcoal uppercase"
                  >
                    Phone / WhatsApp Number{' '}
                    <span className="text-muted-rose">*</span>
                  </label>
                  <input
                    id="enquiry-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, phone: e.target.value }))
                    }
                    placeholder="+91 ..."
                    className="mt-1.5 w-full rounded-lg border border-border-rose bg-ivory px-3.5 py-2.5 text-sm text-charcoal placeholder:text-charcoal-soft/50 focus:border-muted-rose focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-rose-700" role="alert">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="enquiry-category"
                  className="block text-xs font-medium tracking-wide text-charcoal uppercase"
                >
                  Saree / Collection of Interest
                </label>
                <select
                  id="enquiry-category"
                  value={form.category}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, category: e.target.value }))
                  }
                  className="mt-1.5 w-full rounded-lg border border-border-rose bg-ivory px-3.5 py-2.5 text-sm text-charcoal focus:border-muted-rose focus:outline-none"
                >
                  {collections.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                  <option value="Retail / Personal Styling Enquiry">
                    Retail / Personal Styling Enquiry
                  </option>
                  <option value="Wholesale Enquiry">Wholesale Enquiry</option>
                </select>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="enquiry-message"
                  className="block text-xs font-medium tracking-wide text-charcoal uppercase"
                >
                  Message <span className="text-muted-rose">*</span>
                </label>
                <textarea
                  id="enquiry-message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, message: e.target.value }))
                  }
                  placeholder="Share preferred colours, occasion, or any specific saree you are looking for..."
                  className="mt-1.5 w-full rounded-lg border border-border-rose bg-ivory px-3.5 py-2.5 text-sm text-charcoal placeholder:text-charcoal-soft/50 focus:border-muted-rose focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-rose-700" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="mt-6">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-charcoal px-6 py-3 text-sm font-medium tracking-wide text-ivory transition hover:bg-charcoal-soft disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto cursor-pointer"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {isSubmitting ? 'Opening WhatsApp...' : 'Continue to WhatsApp'}
                  </span>
                </button>
              </div>

              {statusNotice && (
                <div
                  role={statusNotice.type === 'error' ? 'alert' : 'status'}
                  className={`mt-5 rounded-xl border p-4 text-xs leading-relaxed ${
                    statusNotice.type === 'error'
                      ? 'border-rose-300 bg-rose-50 text-rose-900'
                      : 'border-border-rose bg-soft-pink/60 text-charcoal'
                  }`}
                >
                  <p>{statusNotice.text}</p>

                  {whatsappUrl && (
                    <div className="mt-3">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-charcoal px-4 py-2 text-xs font-medium tracking-wide text-ivory transition hover:bg-charcoal-soft"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open WhatsApp</span>
                      </a>
                    </div>
                  )}

                  {preparedMessage && (
                    <div className="mt-3 rounded-lg border border-border-rose bg-ivory p-3">
                      <pre className="whitespace-pre-wrap font-sans text-xs text-charcoal-soft">
                        {preparedMessage}
                      </pre>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={handleCopy}
                          className="inline-flex items-center gap-1.5 rounded-full border border-border-rose px-3 py-1 text-xs font-medium text-charcoal hover:bg-soft-pink cursor-pointer"
                        >
                          {copied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-700" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copy Enquiry Message</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
