import React from 'react';
import { RotateCcw, Maximize2, Minimize2, Sparkles } from 'lucide-react';

interface SoftwareDemoFrameProps {
  title: string;
  subtitle?: string;
  badge?: string;
  onReset?: () => void;
  isFullscreen?: boolean;
  onToggleFullscreen?: () => void;
  toolbarRight?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export const SoftwareDemoFrame: React.FC<SoftwareDemoFrameProps> = ({
  title,
  subtitle,
  badge = 'Interactive Concept Demo',
  onReset,
  isFullscreen = false,
  onToggleFullscreen,
  toolbarRight,
  children,
  className = '',
}) => {
  return (
    <div
      className={`rounded-xl border border-border-corporate bg-white shadow-[0_12px_36px_-16px_rgba(12,22,56,0.14)] overflow-hidden ${
        isFullscreen ? 'fixed inset-3 sm:inset-6 z-50 flex flex-col' : ''
      } ${className}`.trim()}
    >
      {/* Top Window Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 sm:px-4 py-2.5 bg-[#F9F8FD] border-b border-border-corporate">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="hidden sm:flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E1DCF0]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#E1DCF0]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#E1DCF0]" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs sm:text-sm font-semibold text-graphite truncate">
                {title}
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-brand-mist text-[10px] font-semibold text-graphite border border-border-corporate">
                <Sparkles className="w-2.5 h-2.5 text-brand-violet" aria-hidden="true" />
                {badge}
              </span>
            </div>
            {subtitle && (
              <p className="text-[11px] text-muted-text truncate">{subtitle}</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {toolbarRight}
          {onReset && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-border-corporate bg-white hover:bg-brand-mist text-[11px] font-medium text-graphite transition-colors cursor-pointer"
              title="Reset demonstration to initial sample data"
            >
              <RotateCcw className="w-3 h-3" aria-hidden="true" />
              <span>Reset Demo</span>
            </button>
          )}
          {onToggleFullscreen && (
            <button
              type="button"
              onClick={onToggleFullscreen}
              className="inline-flex items-center justify-center w-7 h-7 rounded-md border border-border-corporate bg-white hover:bg-brand-mist text-graphite transition-colors cursor-pointer"
              aria-label={isFullscreen ? 'Exit fullscreen preview' : 'Open fullscreen preview'}
              title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
            >
              {isFullscreen ? (
                <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
          )}
        </div>
      </div>

      {/* Main Demo Content */}
      <div className={isFullscreen ? 'flex-1 overflow-y-auto' : ''}>{children}</div>
    </div>
  );
};
