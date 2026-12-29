import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FAQItem } from '@/types';

interface FaqAccordionProps {
  items: FAQItem[];
  idPrefix?: string;
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({ items, idPrefix = 'faq' }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const buttonId = `${idPrefix}-btn-${index}`;
        const panelId = `${idPrefix}-panel-${index}`;

        return (
          <div
            key={item.question}
            className="rounded-2xl border border-border-slate bg-white overflow-hidden transition-shadow hover:shadow-xs"
          >
            <h3 className="m-0">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(index)}
                className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left min-h-[56px] cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-blue"
              >
                <span className="text-base sm:text-lg font-semibold text-text-primary">
                  {item.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-text-secondary shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-brand-blue' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="px-5 sm:px-6 pb-5 pt-0 text-sm sm:text-base text-text-secondary leading-relaxed border-t border-border-slate/50"
            >
              <p className="pt-3">{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};
