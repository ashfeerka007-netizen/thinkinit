import React from 'react';

export interface DemoBarSeries {
  label: string;
  primary: number;
  secondary?: number;
}

interface DemoChartProps {
  title: string;
  data: DemoBarSeries[];
  primaryLabel: string;
  secondaryLabel?: string;
  formatValue?: (val: number) => string;
  heightClass?: string;
}

export const DemoChart: React.FC<DemoChartProps> = ({
  title,
  data,
  primaryLabel,
  secondaryLabel,
  formatValue = (v) => String(v),
  heightClass = 'h-36',
}) => {
  const maxVal = Math.max(
    1,
    ...data.flatMap((d) => [d.primary, d.secondary ?? 0]),
  );

  return (
    <div className="rounded-lg border border-border-corporate bg-white p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <h4 className="text-xs font-semibold text-graphite">{title}</h4>
        <div className="flex items-center gap-3 text-[10px] text-muted-text">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-[#0C1638]" />
            {primaryLabel}
          </span>
          {secondaryLabel && (
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#7C5CFC]" />
              {secondaryLabel}
            </span>
          )}
        </div>
      </div>

      <div className={`${heightClass} flex items-end gap-2 sm:gap-3 pt-4 border-b border-border-corporate pb-1.5`}>
        {data.map((item) => {
          const h1 = Math.max(6, Math.round((item.primary / maxVal) * 100));
          const h2 =
            item.secondary !== undefined
              ? Math.max(6, Math.round((item.secondary / maxVal) * 100))
              : null;

          return (
            <div key={item.label} className="flex-1 flex flex-col items-center justify-end h-full min-w-0">
              <div className="w-full flex items-end justify-center gap-1 h-full">
                <div
                  className="w-full max-w-[18px] rounded-t-sm bg-[#0C1638] transition-all duration-300"
                  style={{ height: `${h1}%` }}
                  title={`${item.label} (${primaryLabel}): ${formatValue(item.primary)}`}
                />
                {h2 !== null && item.secondary !== undefined && (
                  <div
                    className="w-full max-w-[18px] rounded-t-sm bg-[#7C5CFC] transition-all duration-300"
                    style={{ height: `${h2}%` }}
                    title={`${item.label} (${secondaryLabel}): ${formatValue(item.secondary)}`}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex items-center gap-2 sm:gap-3 pt-1.5">
        {data.map((item) => (
          <div
            key={`lbl-${item.label}`}
            className="flex-1 text-center text-[10px] font-medium text-muted-text truncate"
          >
            {item.label}
          </div>
        ))}
      </div>
    </div>
  );
};
