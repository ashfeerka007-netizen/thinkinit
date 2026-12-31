import React, { useEffect, useState } from 'react';
import { Monitor, Smartphone, Maximize2, X, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

interface ProductShowcaseProps {
  productId: string;
  productTitle: string;
  desktopImage: string;
  mobileImage: string;
  detailUrl?: string;
  demoUrl?: string;
  previewType?: 'concept' | 'authentic';
  compact?: boolean;
}

export const ProductShowcase: React.FC<ProductShowcaseProps> = ({
  productTitle,
  desktopImage,
  mobileImage,
  detailUrl,
  demoUrl,
  previewType = 'concept',
  compact = false,
}) => {
  const [activeDevice, setActiveDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState(0);

  const slides = [
    { label: `${productTitle} — Desktop Concept`, src: desktopImage, width: 1440, height: 900 },
    { label: `${productTitle} — Mobile Concept`, src: mobileImage, width: 390, height: 844 },
  ];

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') setLightboxIdx((i) => (i + 1) % slides.length);
      if (e.key === 'ArrowLeft') setLightboxIdx((i) => (i - 1 + slides.length) % slides.length);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxOpen, slides.length]);

  const openLightbox = (index: number) => {
    setLightboxIdx(index);
    setLightboxOpen(true);
  };

  return (
    <div className="w-full">
      {/* Top Preview Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-cloud-white border border-border-corporate">
          <button
            type="button"
            onClick={() => setActiveDevice('desktop')}
            aria-pressed={activeDevice === 'desktop'}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
              activeDevice === 'desktop'
                ? 'bg-white text-graphite shadow-xs'
                : 'text-secondary-text hover:text-graphite'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Desktop</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveDevice('mobile')}
            aria-pressed={activeDevice === 'mobile'}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
              activeDevice === 'mobile'
                ? 'bg-white text-graphite shadow-xs'
                : 'text-secondary-text hover:text-graphite'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Mobile</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-md bg-soft-lavender text-brand-violet text-[11px] font-semibold">
            {previewType === 'concept' ? 'Concept Preview' : 'Product Preview'}
          </span>
          <button
            type="button"
            onClick={() => openLightbox(activeDevice === 'desktop' ? 0 : 1)}
            aria-label={`Enlarge ${productTitle} preview`}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-border-corporate bg-white hover:bg-cloud-white text-xs font-medium text-graphite transition-colors cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Enlarge</span>
          </button>
        </div>
      </div>

      {/* Main Device Composition */}
      {activeDevice === 'desktop' ? (
        <div className="relative pb-4 sm:pb-6 sm:pr-5 group">
          <div className="rounded-xl border border-border-corporate bg-white shadow-md overflow-hidden transition-all duration-200 group-hover:shadow-lg group-hover:-translate-y-0.5">
            <div className="flex items-center justify-between px-3.5 py-2 bg-cloud-white border-b border-border-corporate">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
              </div>
              <span className="text-[11px] font-medium text-muted-text truncate px-2">
                {productTitle}
              </span>
              <span className="text-[10px] text-muted-text">16:10</span>
            </div>
            <button
              type="button"
              onClick={() => openLightbox(0)}
              aria-label={`Open full ${productTitle} desktop preview`}
              className="block w-full text-left cursor-zoom-in focus:outline-none"
            >
              <img
                src={desktopImage}
                alt={`${productTitle} desktop interface concept preview`}
                width="1440"
                height="900"
                loading="lazy"
                className="w-full aspect-[16/10] object-cover object-top transition-transform duration-300 group-hover:scale-[1.01]"
              />
            </button>
          </div>

          {/* Overlapping Complementary Mobile Preview */}
          <button
            type="button"
            onClick={() => openLightbox(1)}
            aria-label={`Open ${productTitle} mobile preview`}
            className="hidden sm:block absolute bottom-0 right-0 w-[124px] md:w-[140px] rounded-[18px] border-[3px] border-graphite bg-graphite shadow-xl overflow-hidden cursor-zoom-in transition-transform duration-200 hover:-translate-y-1"
          >
            <div className="flex items-center justify-center py-1 bg-graphite" aria-hidden="true">
              <span className="w-7 h-1 rounded-full bg-slate-700" />
            </div>
            <img
              src={mobileImage}
              alt={`${productTitle} mobile interface concept preview`}
              width="390"
              height="844"
              loading="lazy"
              className="w-full aspect-[9/17.5] object-cover object-top rounded-b-[14px]"
            />
          </button>
        </div>
      ) : (
        <div className="flex justify-center py-2">
          <button
            type="button"
            onClick={() => openLightbox(1)}
            aria-label={`Enlarge ${productTitle} mobile preview`}
            className="w-[230px] sm:w-[250px] rounded-[24px] border-[4px] border-graphite bg-graphite shadow-lg overflow-hidden cursor-zoom-in transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div className="flex items-center justify-center py-1.5 bg-graphite" aria-hidden="true">
              <span className="w-10 h-1 rounded-full bg-slate-700" />
            </div>
            <img
              src={mobileImage}
              alt={`${productTitle} mobile interface concept preview`}
              width="390"
              height="844"
              loading="lazy"
              className="w-full aspect-[9/17.5] object-cover object-top rounded-b-[18px]"
            />
          </button>
        </div>
      )}

      {/* Optional Footer Action Links (when rendered standalone) */}
      {!compact && (detailUrl || demoUrl) && (
        <div className="mt-3 flex flex-wrap items-center gap-4 text-xs font-semibold">
          {detailUrl && (
            <a
              href={detailUrl}
              className="inline-flex items-center gap-1 text-graphite hover:text-brand-violet transition-colors"
            >
              <span>Explore Product</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
          {demoUrl && (
            <a
              href={demoUrl}
              className="text-brand-violet hover:underline transition-colors"
            >
              Request a Demo
            </a>
          )}
        </div>
      )}

      {/* Accessible Fullscreen Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-graphite/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${productTitle} enlarged preview`}
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-w-5xl w-full bg-white rounded-xl overflow-hidden shadow-2xl border border-border-corporate"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-border-corporate bg-cloud-white">
              <div className="flex items-center gap-2.5">
                <span className="text-sm font-semibold text-graphite">
                  {slides[lightboxIdx]?.label}
                </span>
                <span className="px-2 py-0.5 rounded bg-soft-lavender text-brand-violet text-[10px] font-semibold">
                  Concept Preview
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close enlarged preview"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-border-corporate bg-white hover:bg-cloud-white text-graphite cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-mist-grey/50 flex items-center justify-center p-4 sm:p-6 max-h-[78vh] overflow-auto">
              <img
                src={slides[lightboxIdx]?.src}
                alt={slides[lightboxIdx]?.label}
                className={`max-h-[70vh] w-auto rounded-lg shadow-md border border-border-corporate ${
                  lightboxIdx === 1 ? 'max-w-[340px]' : 'max-w-full'
                }`}
              />
            </div>

            <div className="flex items-center justify-between px-4 py-3 border-t border-border-corporate bg-white">
              <button
                type="button"
                onClick={() => setLightboxIdx((i) => (i - 1 + slides.length) % slides.length)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border-corporate text-xs font-medium text-graphite hover:bg-cloud-white cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <span className="text-xs text-muted-text">
                {lightboxIdx + 1} / {slides.length}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIdx((i) => (i + 1) % slides.length)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border-corporate text-xs font-medium text-graphite hover:bg-cloud-white cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
