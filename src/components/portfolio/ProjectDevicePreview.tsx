import React, { useEffect, useRef, useState } from 'react';
import {
  Monitor,
  Smartphone,
  MousePointerClick,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

interface GallerySlide {
  src: string;
  caption: string;
}

interface ProjectDevicePreviewProps {
  title: string;
  liveUrl: string;
  screenshotDesktop: string;
  screenshotDesktopFull?: string;
  screenshotMobile: string;
  gallery?: GallerySlide[];
  badgeLabel?: string;
}

export const ProjectDevicePreview: React.FC<ProjectDevicePreviewProps> = ({
  title,
  liveUrl,
  screenshotDesktop,
  screenshotDesktopFull,
  screenshotMobile,
  gallery = [],
  badgeLabel,
}) => {
  const hostname = liveUrl.replace(/^https?:\/\//, '').replace(/\/+$/, '');
  const viewportRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  const [activeDevice, setActiveDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [isScrolling, setIsScrolling] = useState(false);
  const [travelPx, setTravelPx] = useState(0);
  const [durationSec, setDurationSec] = useState(8);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState(0);

  const activeDesktopSrc = screenshotDesktopFull || screenshotDesktop;

  const slides: Array<{ src: string; caption: string; isMobile?: boolean }> = [
    ...(gallery.length > 0
      ? gallery
      : [{ src: screenshotDesktop, caption: `${title} — Desktop View` }]),
    { src: screenshotMobile, caption: `${title} — Mobile View`, isMobile: true },
  ];

  const computeScrollMetrics = () => {
    const vp = viewportRef.current;
    const img = imgRef.current;
    if (!vp || !img) return;
    const distance = Math.max(0, img.clientHeight - vp.clientHeight);
    setTravelPx(distance);

    if (distance > 0) {
      const computed = Math.min(12, Math.max(6, Math.round((distance / 320) * 1.4)));
      setDurationSec(computed);
    }
  };

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);

    window.addEventListener('resize', computeScrollMetrics);
    computeScrollMetrics();

    return () => {
      mq.removeEventListener('change', onChange);
      window.removeEventListener('resize', computeScrollMetrics);
    };
  }, []);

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

  const canScroll = travelPx > 24 && !reducedMotion;

  return (
    <div className="w-full">
      {/* Device & Fullscreen Controls */}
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
          {badgeLabel && (
            <span className="px-2.5 py-1 rounded-md bg-soft-lavender text-brand-violet text-[11px] font-semibold">
              {badgeLabel}
            </span>
          )}
          <button
            type="button"
            onClick={() => {
              setLightboxIdx(activeDevice === 'mobile' ? slides.length - 1 : 0);
              setLightboxOpen(true);
            }}
            aria-label={`View fullscreen preview of ${title}`}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-border-corporate bg-white hover:bg-cloud-white text-xs font-medium text-graphite transition-colors cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">View Fullscreen</span>
          </button>
        </div>
      </div>

      {activeDevice === 'desktop' ? (
        <div className="relative w-full pb-6 sm:pb-8 sm:pr-6">
          {/* Desktop Browser Frame */}
          <div
            className="rounded-xl border border-border-corporate bg-white shadow-md overflow-hidden"
            onMouseEnter={() => {
              computeScrollMetrics();
              if (canScroll) setIsScrolling(true);
            }}
            onMouseLeave={() => setIsScrolling(false)}
          >
            <div className="flex items-center justify-between px-3.5 py-2 bg-cloud-white border-b border-border-corporate">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
              </div>

              <div className="flex items-center gap-1.5 px-3 py-0.5 rounded-md bg-white border border-border-corporate text-[11px] text-secondary-text max-w-[240px] truncate">
                <Monitor className="w-3 h-3 text-muted-text shrink-0" aria-hidden="true" />
                <span className="truncate">{hostname}</span>
              </div>

              {canScroll ? (
                <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-medium text-muted-text">
                  <MousePointerClick className="w-3 h-3 text-brand-violet" aria-hidden="true" />
                  <span>Hover to scroll</span>
                </span>
              ) : (
                <span className="text-[10px] font-medium text-muted-text">Desktop</span>
              )}
            </div>

            <div
              ref={viewportRef}
              className="relative w-full aspect-[16/10] overflow-hidden bg-cloud-white"
            >
              <img
                ref={imgRef}
                src={activeDesktopSrc}
                alt={`${title} desktop website preview`}
                width="1440"
                height="900"
                loading="lazy"
                onLoad={computeScrollMetrics}
                style={{
                  transform:
                    isScrolling && canScroll ? `translateY(-${travelPx}px)` : 'translateY(0px)',
                  transitionProperty: 'transform',
                  transitionDuration: isScrolling ? `${durationSec}s` : '1.1s',
                  transitionTimingFunction: isScrolling
                    ? 'cubic-bezier(0.25, 0.1, 0.25, 1)'
                    : 'cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                className="w-full h-auto block will-change-transform"
              />
            </div>
          </div>

          {/* Overlapping Mobile Device Frame */}
          <button
            type="button"
            onClick={() => {
              setLightboxIdx(slides.length - 1);
              setLightboxOpen(true);
            }}
            aria-label={`Enlarge ${title} mobile preview`}
            className="hidden sm:block absolute bottom-0 right-0 w-[138px] md:w-[154px] rounded-[18px] border-[3px] border-graphite bg-graphite shadow-xl overflow-hidden cursor-zoom-in transition-transform duration-200 hover:-translate-y-1"
          >
            <div className="flex items-center justify-center py-1 bg-graphite" aria-hidden="true">
              <span className="w-8 h-1 rounded-full bg-slate-700" />
            </div>
            <div className="relative aspect-[9/17.5] w-full overflow-hidden bg-white rounded-b-[14px]">
              <img
                src={screenshotMobile}
                alt={`${title} mobile website preview`}
                width="390"
                height="844"
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </button>
        </div>
      ) : (
        <div className="flex justify-center py-2">
          <button
            type="button"
            onClick={() => {
              setLightboxIdx(slides.length - 1);
              setLightboxOpen(true);
            }}
            aria-label={`Enlarge ${title} mobile preview`}
            className="w-[230px] sm:w-[250px] rounded-[24px] border-[4px] border-graphite bg-graphite shadow-lg overflow-hidden cursor-zoom-in"
          >
            <div className="flex items-center justify-center py-1.5 bg-graphite" aria-hidden="true">
              <span className="w-10 h-1 rounded-full bg-slate-700" />
            </div>
            <img
              src={screenshotMobile}
              alt={`${title} mobile website preview`}
              width="390"
              height="844"
              loading="lazy"
              className="w-full aspect-[9/17.5] object-cover object-top rounded-b-[18px]"
            />
          </button>
        </div>
      )}

      {/* Fullscreen Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-graphite/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} fullscreen preview`}
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-w-5xl w-full bg-white rounded-xl overflow-hidden shadow-2xl border border-border-corporate"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-border-corporate bg-cloud-white">
              <span className="text-sm font-semibold text-graphite">
                {slides[lightboxIdx]?.caption}
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close fullscreen preview"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-border-corporate bg-white hover:bg-cloud-white text-graphite cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="bg-mist-grey/50 flex items-center justify-center p-4 sm:p-6 max-h-[78vh] overflow-auto">
              <img
                src={slides[lightboxIdx]?.src}
                alt={slides[lightboxIdx]?.caption}
                className={`max-h-[70vh] w-auto rounded-lg shadow-md border border-border-corporate ${
                  slides[lightboxIdx]?.isMobile ? 'max-w-[340px]' : 'max-w-full'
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
