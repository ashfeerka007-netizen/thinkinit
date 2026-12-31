import React from 'react';
import { Monitor, Tablet, Smartphone } from 'lucide-react';

export type PreviewDevice = 'desktop' | 'tablet' | 'mobile';

interface DevicePreviewSwitcherProps {
  device: PreviewDevice;
  onChange: (device: PreviewDevice) => void;
  compact?: boolean;
}

export const DevicePreviewSwitcher: React.FC<DevicePreviewSwitcherProps> = ({
  device,
  onChange,
  compact = false,
}) => {
  const options: Array<{ id: PreviewDevice; label: string; icon: React.ReactNode }> = [
    { id: 'desktop', label: 'Desktop', icon: <Monitor className="w-3.5 h-3.5" aria-hidden="true" /> },
    { id: 'tablet', label: 'Tablet', icon: <Tablet className="w-3.5 h-3.5" aria-hidden="true" /> },
    { id: 'mobile', label: 'Mobile', icon: <Smartphone className="w-3.5 h-3.5" aria-hidden="true" /> },
  ];

  return (
    <div
      className="inline-flex items-center rounded-lg border border-border-corporate bg-white p-0.5"
      role="group"
      aria-label="Preview device viewport"
    >
      {options.map((opt) => {
        const active = device === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onChange(opt.id)}
            aria-pressed={active}
            className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
              active
                ? 'bg-graphite text-white'
                : 'text-secondary-text hover:text-graphite hover:bg-brand-mist'
            }`}
          >
            {opt.icon}
            {!compact && <span>{opt.label}</span>}
          </button>
        );
      })}
    </div>
  );
};
