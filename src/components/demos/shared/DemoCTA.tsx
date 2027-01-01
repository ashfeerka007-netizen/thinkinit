import React from 'react';
import { ArrowRight, ArrowLeft, Info } from 'lucide-react';

interface DemoCTAProps {
  serviceId: string;
  serviceSlug: string;
  serviceName: string;
}

export const DemoCTA: React.FC<DemoCTAProps> = ({
  serviceId,
  serviceSlug,
  serviceName,
}) => {
  return (
    <div className="mt-6 rounded-xl border border-border-corporate bg-[#F9F8FD] p-4 sm:p-5 space-y-4">
      <div className="flex items-start gap-2.5 text-xs text-secondary-text">
        <Info className="w-4 h-4 text-brand-violet shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          <strong>Interactive Concept Demo:</strong> Interactive demonstration using fictional sample data. Features and workflows can be customised according to business requirements.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border-corporate">
        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href="/"
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg border border-border-corporate bg-white hover:bg-brand-mist text-xs font-medium text-graphite transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to ThinkinIT</span>
          </a>
          <a
            href={`/services/${serviceSlug}/`}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg border border-border-corporate bg-white hover:bg-brand-mist text-xs font-medium text-graphite transition-colors"
          >
            <span>View {serviceName}</span>
          </a>
        </div>

        <a
          href={`/get-a-quote/?service=${encodeURIComponent(serviceId)}`}
          className="inline-flex items-center gap-1.5 min-h-[42px] px-5 py-2 rounded-lg bg-graphite hover:bg-graphite-secondary text-white text-xs sm:text-sm font-medium transition-colors"
        >
          <span>Request a Similar Solution</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
};
