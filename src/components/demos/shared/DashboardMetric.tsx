import React from 'react';

interface DashboardMetricProps {
  label: string;
  value: string;
  hint?: string;
  tone?: 'default' | 'violet' | 'success' | 'warning' | 'danger';
}

const TONE_CLASSES: Record<NonNullable<DashboardMetricProps['tone']>, string> = {
  default: 'text-graphite',
  violet: 'text-brand-violet',
  success: 'text-[#027A48]',
  warning: 'text-[#B45309]',
  danger: 'text-[#B42318]',
};

export const DashboardMetric: React.FC<DashboardMetricProps> = ({
  label,
  value,
  hint,
  tone = 'default',
}) => {
  return (
    <div className="rounded-lg border border-border-corporate bg-white p-3 sm:p-3.5">
      <div className="text-[11px] font-medium text-muted-text truncate">{label}</div>
      <div className={`mt-1 text-base sm:text-lg font-bold tracking-tight ${TONE_CLASSES[tone]}`}>
        {value}
      </div>
      {hint && <div className="mt-0.5 text-[10px] text-muted-text truncate">{hint}</div>}
    </div>
  );
};

interface StatusIndicatorProps {
  label: string;
  tone?: 'neutral' | 'violet' | 'success' | 'warning' | 'danger' | 'navy';
}

const STATUS_STYLES: Record<NonNullable<StatusIndicatorProps['tone']>, string> = {
  neutral: 'bg-[#F4F2FB] text-graphite border-[#E4E1F0]',
  violet: 'bg-[#F4F2FB] text-[#5B3FD9] border-[#D9D0FB]',
  success: 'bg-emerald-50 text-[#027A48] border-emerald-200',
  warning: 'bg-amber-50 text-[#92400E] border-amber-200',
  danger: 'bg-red-50 text-[#B42318] border-red-200',
  navy: 'bg-[#0C1638] text-white border-[#0C1638]',
};

export const StatusIndicator: React.FC<StatusIndicatorProps> = ({
  label,
  tone = 'neutral',
}) => {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full border text-[10px] font-semibold whitespace-nowrap ${STATUS_STYLES[tone]}`}
    >
      {label}
    </span>
  );
};
