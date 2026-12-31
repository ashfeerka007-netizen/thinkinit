import React, { useEffect, useRef, useState } from 'react';
import { Monitor, Smartphone, MousePointerClick } from 'lucide-react';

interface ProjectDevicePreviewProps {
  title: string;
  liveUrl: string;
  screenshotDesktop: string;
  screenshotDesktopFull?: string;
  screenshotMobile: string;
}

export const ProjectDevicePreview: React.FC<ProjectDevicePreviewProps> = ({
  title,
  liveUrl,
  screenshotDesktop,
  screenshotDesktopFull,
  screenshotMobile,
}) => {
  const hostname = liveUrl.replace(/^https?:\/\//, '').replace(/\/+$/, '');
  const viewportRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  const [isScrolling, setIsScrolling] = useState(false);
  const [travelPx, setTravelPx] = useState(0);
  const [durationSec, setDurationSec] = useState(8);
  const [reducedMotion, setReducedMotion] = useState(false);

  const activeDesktopSrc = screenshotDesktopFull || screenshotDesktop;

  const computeScrollMetrics = () => {
    const vp = viewportRef.current;
    const img = imgRef.current;
    if (!vp || !img) return;
    const vpHeight = vp.clientHeight;
    const renderedImgHeight = img.clientHeight;
    const distance = Math.max(0, renderedImgHeight - vpHeight);
    setTravelPx(distance);

    if (distance > 0) {
      // Scale duration naturally between 6s and 12s based on scroll distance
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

  const canScroll = travelPx > 24 && !reducedMotion;

  return (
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
        {/* Minimal Browser Chrome */}
        <div className="flex items-center justify-between px-3.5 py-2 bg-cloud-white border-b border-border-corporate">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
          </div>

          <div className="flex items-center gap-1.5 px-3 py-0.5 rounded-md bg-white border border-border-corporate text-[11px] text-secondary-text max-w-[220px] truncate">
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

        {/* Scrollable Website Viewport */}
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
              transform: isScrolling && canScroll ? `translateY(-${travelPx}px)` : 'translateY(0px)',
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
      <div className="hidden sm:block absolute bottom-0 right-0 w-[138px] md:w-[154px] rounded-[18px] border-[3px] border-graphite bg-graphite shadow-xl overflow-hidden">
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
      </div>

      {/* Mobile-only compact indicator */}
      <div className="mt-2.5 flex sm:hidden items-center justify-between text-[11px] text-muted-text px-1">
        <span className="inline-flex items-center gap-1.5">
          <Smartphone className="w-3.5 h-3.5 text-brand-violet" aria-hidden="true" />
          <span>Responsive mobile build</span>
        </span>
        <span className="font-mono">{hostname}</span>
      </div>
    </div>
  );
};
