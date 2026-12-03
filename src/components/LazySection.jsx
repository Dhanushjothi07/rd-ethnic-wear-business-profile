import { MessageCircle, RefreshCw } from 'lucide-react';
import { Component, Suspense, useEffect, useRef, useState } from 'react';
import { getWhatsAppLink } from '../Config/whatsapp';

class SectionErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      const waUrl = getWhatsAppLink(
        'Hello RD Ethnic Wear, I would like to connect regarding your saree collections.'
      );

      return (
        <div className="mx-auto max-w-2xl px-4 py-12 text-center">
          <div className="rounded-2xl border border-border-rose bg-soft-pink/40 p-6 sm:p-8">
            <p className="font-serif text-xl font-medium text-charcoal">
              Unable to load this section right now
            </p>
            <p className="mt-2 text-sm text-charcoal-soft">
              Please reload the page or connect with us directly on WhatsApp.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex items-center gap-2 rounded-full border border-charcoal/25 bg-ivory px-5 py-2.5 text-xs font-medium tracking-wide text-charcoal transition hover:bg-soft-pink cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reload Page</span>
              </button>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-charcoal px-5 py-2.5 text-xs font-medium tracking-wide text-ivory transition hover:bg-charcoal-soft"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export function LazySection({
  id,
  fallbackClassName = 'min-h-[600px] bg-ivory',
  rootMargin = '300px 0px',
  children,
}) {
  const wrapperRef = useRef(null);
  const [shouldMount, setShouldMount] = useState(() =>
    Boolean(
      typeof IntersectionObserver === 'undefined' ||
        (id &&
          typeof window !== 'undefined' &&
          window.location.hash === `#${id}`)
    )
  );

  useEffect(() => {
    if (!id || shouldMount) return undefined;

    const onHashChange = () => {
      if (window.location.hash === `#${id}`) {
        setShouldMount(true);
      }
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [id, shouldMount]);

  useEffect(() => {
    if (shouldMount) return undefined;
    const target = wrapperRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldMount(true);
          observer.disconnect();
        }
      },
      { rootMargin, threshold: 0 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [rootMargin, shouldMount]);

  return (
    <div id={id} ref={wrapperRef}>
      {shouldMount ? (
        <SectionErrorBoundary>
          <Suspense
            fallback={<div aria-hidden="true" className={fallbackClassName} />}
          >
            {children}
          </Suspense>
        </SectionErrorBoundary>
      ) : (
        <div aria-hidden="true" className={fallbackClassName} />
      )}
    </div>
  );
}
