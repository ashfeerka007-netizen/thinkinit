import React, { useState } from 'react';
import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import {
  DevicePreviewSwitcher,
  type PreviewDevice,
} from '@/components/demos/shared/DevicePreviewSwitcher';

type SampleTab = 'home' | 'services' | 'about' | 'contact';

export const CustomWebsiteMiniPreview: React.FC = () => {
  const [device, setDevice] = useState<PreviewDevice>('desktop');
  const [tab, setTab] = useState<SampleTab>('home');

  const containerWidthClass =
    device === 'mobile'
      ? 'max-w-[290px]'
      : device === 'tablet'
        ? 'max-w-[460px]'
        : 'w-full';

  return (
    <div className="rounded-xl border border-border-corporate bg-white shadow-[0_10px_30px_-14px_rgba(12,22,56,0.12)] overflow-hidden">
      {/* Minimal Browser Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 bg-[#F9F8FD] border-b border-border-corporate">
        <div className="flex items-center gap-2 min-w-0">
          <div className="hidden sm:flex items-center gap-1" aria-hidden="true">
            <span className="w-2 h-2 rounded-full bg-[#D8D3EC]" />
            <span className="w-2 h-2 rounded-full bg-[#D8D3EC]" />
            <span className="w-2 h-2 rounded-full bg-[#D8D3EC]" />
          </div>
          <span className="px-2.5 py-0.5 rounded bg-white border border-border-corporate text-[10px] text-muted-text truncate">
            kaveristudio.example
          </span>
        </div>

        <div className="flex items-center gap-2">
          <DevicePreviewSwitcher device={device} onChange={setDevice} compact />
          <a
            href="/demos/custom-website/"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-graphite hover:bg-graphite-secondary text-white text-[11px] font-medium transition-colors"
          >
            <span>Try Demo</span>
            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Responsive Preview Stage */}
      <div className="p-3 sm:p-4 bg-[#F4F2FB]/60 flex justify-center min-h-[300px]">
        <div
          className={`${containerWidthClass} mx-auto rounded-lg border border-border-corporate bg-white overflow-hidden transition-all duration-200 flex flex-col`}
        >
          {/* Sample Business Header */}
          <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-border-corporate bg-white">
            <span className="text-xs font-bold text-graphite tracking-tight">
              Kaveri Studio
            </span>
            {device === 'mobile' ? (
              <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-brand-mist text-graphite">
                Menu
              </span>
            ) : (
              <div className="flex items-center gap-2.5 text-[10px]">
                {(['home', 'services', 'about', 'contact'] as SampleTab[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTab(t)}
                    className={`capitalize cursor-pointer transition-colors ${
                      tab === t
                        ? 'font-semibold text-brand-violet'
                        : 'text-secondary-text hover:text-graphite'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            )}
          </div>

          {device === 'mobile' && (
            <div className="flex items-center gap-1 px-2.5 py-1.5 bg-[#F9F8FD] border-b border-border-corporate overflow-x-auto">
              {(['home', 'services', 'about', 'contact'] as SampleTab[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTab(t)}
                  className={`px-2 py-0.5 rounded text-[10px] capitalize cursor-pointer ${
                    tab === t ? 'bg-graphite text-white font-medium' : 'text-secondary-text'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          )}

          {/* Sample Business Page Body */}
          <div className="p-3.5 sm:p-4 space-y-3 flex-1">
            {tab === 'home' && (
              <>
                <div className="rounded-lg bg-[#0C1638] text-white p-3.5 sm:p-4">
                  <p className="text-[9px] uppercase tracking-wider text-[#F5B921] font-semibold">
                    Sample Architecture &amp; Interiors
                  </p>
                  <h4 className="mt-1 text-sm sm:text-base font-bold leading-snug text-white">
                    Thoughtful spaces crafted for modern Kerala living.
                  </h4>
                  <p className="mt-1 text-[11px] text-[#D4CEF6] leading-relaxed">
                    Residential planning, sustainable timber joinery, and turnkey interior execution.
                  </p>
                </div>
                <div
                  className={`grid gap-2 ${
                    device === 'mobile'
                      ? 'grid-cols-1'
                      : device === 'tablet'
                        ? 'grid-cols-2'
                        : 'grid-cols-3'
                  }`}
                >
                  <div className="rounded-md border border-border-corporate p-2.5 bg-[#F9F8FD]">
                    <div className="text-[11px] font-semibold text-graphite">Space Planning</div>
                    <div className="text-[10px] text-muted-text mt-0.5">Climate-first layouts</div>
                  </div>
                  <div className="rounded-md border border-border-corporate p-2.5 bg-[#F9F8FD]">
                    <div className="text-[11px] font-semibold text-graphite">Custom Joinery</div>
                    <div className="text-[10px] text-muted-text mt-0.5">Bespoke teak &amp; cane</div>
                  </div>
                  <div className="rounded-md border border-border-corporate p-2.5 bg-[#F9F8FD]">
                    <div className="text-[11px] font-semibold text-graphite">Turnkey Delivery</div>
                    <div className="text-[10px] text-muted-text mt-0.5">On-schedule handover</div>
                  </div>
                </div>
              </>
            )}

            {tab === 'services' && (
              <div className="space-y-2">
                <div className="text-xs font-semibold text-graphite">Studio Capabilities</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                  <div className="p-2.5 rounded border border-border-corporate bg-[#F9F8FD]">
                    <div className="font-semibold text-graphite">Residential Architecture</div>
                    <p className="text-muted-text text-[10px] mt-0.5">Concept to structural drawings</p>
                  </div>
                  <div className="p-2.5 rounded border border-border-corporate bg-[#F9F8FD]">
                    <div className="font-semibold text-graphite">Hospitality Interiors</div>
                    <p className="text-muted-text text-[10px] mt-0.5">Boutique villas &amp; eco-resorts</p>
                  </div>
                </div>
              </div>
            )}

            {tab === 'about' && (
              <div className="space-y-2">
                <div className="text-xs font-semibold text-graphite">About Kaveri Studio</div>
                <p className="text-[11px] text-secondary-text leading-relaxed">
                  Fictional sample studio demonstrating how a custom business website communicates credibility, clarity, and direct enquiry pathways.
                </p>
              </div>
            )}

            {tab === 'contact' && (
              <div className="space-y-2 text-[11px]">
                <div className="text-xs font-semibold text-graphite">Studio Enquiry (Sample)</div>
                <div className="flex items-center gap-1.5 text-secondary-text">
                  <MapPin className="w-3.5 h-3.5 text-brand-violet" aria-hidden="true" />
                  <span>Kalpetta, Wayanad (Sample Address)</span>
                </div>
                <div className="flex items-center gap-1.5 text-secondary-text">
                  <Phone className="w-3.5 h-3.5 text-brand-violet" aria-hidden="true" />
                  <span>+91 98765 00000 (Sample)</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
