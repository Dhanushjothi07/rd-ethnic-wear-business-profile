/**
 * Signature Heritage Loom Illustration
 * Derived from the supplied Loom2.png studio photograph.
 */
export function LoomIllustration({ className = '', showCaption = true }) {
  return (
    <figure className={`relative ${className}`}>
      <div className="relative overflow-hidden rounded-2xl border border-border-rose bg-ivory/90 p-5 sm:p-8 shadow-xs">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-blush/35 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 -left-10 h-36 w-36 rounded-full bg-soft-pink/70 blur-2xl"
        />

        <img
          src="/illustrations/traditional-loom.svg"
          alt="Fine-line heritage illustration of a traditional wooden handloom with vertical warp threads and woven cloth"
          className="relative z-10 mx-auto h-auto w-full max-w-lg select-none"
          loading="lazy"
          width="640"
          height="480"
        />
      </div>

      {showCaption && (
        <figcaption className="mt-3 flex items-center justify-between px-1 text-xs tracking-wide text-charcoal-soft">
          <span className="font-serif italic text-sm text-charcoal">
            The Heritage Handloom — Warp, Reed &amp; Weft
          </span>
          <span className="uppercase tracking-widest text-[11px] text-muted-rose">
            Archival Study
          </span>
        </figcaption>
      )}
    </figure>
  );
}
