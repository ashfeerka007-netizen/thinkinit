import React, { useState } from 'react';
import { Menu, X, MapPin, Phone, Mail, CheckCircle2 } from 'lucide-react';
import { SoftwareDemoFrame } from '@/components/demos/shared/SoftwareDemoFrame';
import {
  DevicePreviewSwitcher,
  type PreviewDevice,
} from '@/components/demos/shared/DevicePreviewSwitcher';

type SitePage = 'home' | 'services' | 'about' | 'contact';

export const CustomWebsiteExpandedDemo: React.FC = () => {
  const [device, setDevice] = useState<PreviewDevice>('desktop');
  const [activePage, setActivePage] = useState<SitePage>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [enquirySent, setEnquirySent] = useState(false);

  const handleReset = () => {
    setDevice('desktop');
    setActivePage('home');
    setMobileMenuOpen(false);
    setEnquirySent(false);
  };

  const frameWidth =
    device === 'mobile'
      ? 'max-w-[390px]'
      : device === 'tablet'
        ? 'max-w-[768px]'
        : 'w-full';

  const navigate = (page: SitePage) => {
    setActivePage(page);
    setMobileMenuOpen(false);
  };

  return (
    <SoftwareDemoFrame
      title="Kaveri Studio — Custom Business Website"
      subtitle="kaveristudio.example · Responsive Layout & Navigation Demo"
      onReset={handleReset}
      isFullscreen={isFullscreen}
      onToggleFullscreen={() => setIsFullscreen((v) => !v)}
      toolbarRight={<DevicePreviewSwitcher device={device} onChange={setDevice} />}
    >
      <div className="p-4 sm:p-6 bg-[#F4F2FB]/70 flex justify-center">
        <div
          className={`${frameWidth} mx-auto rounded-lg border border-border-corporate bg-white shadow-sm overflow-hidden transition-all duration-300`}
        >
          {/* Sample Website Navigation */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-border-corporate bg-white">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="text-sm sm:text-base font-bold text-graphite tracking-tight cursor-pointer"
            >
              Kaveri Studio
            </button>

            {device === 'mobile' ? (
              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label="Toggle sample mobile menu"
                className="inline-flex items-center justify-center w-8 h-8 rounded border border-border-corporate text-graphite cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            ) : (
              <nav className="flex items-center gap-5 text-xs font-medium" aria-label="Sample site navigation">
                {(['home', 'services', 'about', 'contact'] as SitePage[]).map((page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => navigate(page)}
                    className={`capitalize cursor-pointer transition-colors ${
                      activePage === page
                        ? 'text-brand-violet font-semibold'
                        : 'text-secondary-text hover:text-graphite'
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </nav>
            )}
          </div>

          {device === 'mobile' && mobileMenuOpen && (
            <div className="px-4 py-2.5 bg-[#F9F8FD] border-b border-border-corporate flex flex-col gap-1.5">
              {(['home', 'services', 'about', 'contact'] as SitePage[]).map((page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => navigate(page)}
                  className={`text-left px-2.5 py-1.5 rounded text-xs capitalize cursor-pointer ${
                    activePage === page ? 'bg-graphite text-white font-medium' : 'text-graphite'
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
          )}

          {/* Scrollable Sample Website Content */}
          <div className="max-h-[540px] overflow-y-auto p-5 sm:p-8 space-y-8">
            {activePage === 'home' && (
              <>
                <div className="rounded-xl bg-[#0C1638] text-white p-6 sm:p-10 space-y-4">
                  <p className="text-[11px] uppercase tracking-widest text-[#F5B921] font-semibold">
                    Architecture · Timber Joinery · Interiors
                  </p>
                  <h2 className="text-xl sm:text-3xl font-bold leading-tight text-white max-w-xl">
                    Thoughtful spaces crafted for modern Kerala living.
                  </h2>
                  <p className="text-xs sm:text-sm text-[#D4CEF6] max-w-lg leading-relaxed">
                    Kaveri Studio is a fictional local architecture and interior practice illustrating how a custom ThinkinIT website structures services, credibility, and client enquiries.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => navigate('services')}
                      className="px-4 py-2 rounded-lg bg-[#7C5CFC] hover:bg-[#6B48F5] text-white text-xs font-semibold cursor-pointer transition-colors"
                    >
                      Explore Services
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('contact')}
                      className="px-4 py-2 rounded-lg border border-white/25 text-white text-xs font-medium hover:bg-white/10 cursor-pointer transition-colors"
                    >
                      Book Consultation
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm sm:text-base font-bold text-graphite mb-3">
                    Core Capabilities
                  </h3>
                  <div
                    className={`grid gap-3.5 ${
                      device === 'mobile'
                        ? 'grid-cols-1'
                        : device === 'tablet'
                          ? 'grid-cols-2'
                          : 'grid-cols-3'
                    }`}
                  >
                    {[
                      {
                        title: 'Residential Architecture',
                        desc: 'Climate-responsive home planning tailored to Wayanad terrain and natural light.',
                      },
                      {
                        title: 'Custom Timber Joinery',
                        desc: 'Bespoke doors, staircases, and built-in cabinetry fabricated in-house.',
                      },
                      {
                        title: 'Turnkey Interiors',
                        desc: 'End-to-end material selection, lighting design, and site supervision.',
                      },
                    ].map((item) => (
                      <div
                        key={item.title}
                        className="rounded-lg border border-border-corporate p-4 bg-[#F9F8FD]"
                      >
                        <h4 className="text-xs sm:text-sm font-semibold text-graphite">
                          {item.title}
                        </h4>
                        <p className="mt-1.5 text-xs text-secondary-text leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {activePage === 'services' && (
              <div className="space-y-4">
                <h2 className="text-lg sm:text-2xl font-bold text-graphite">
                  Our Design &amp; Build Services
                </h2>
                <div
                  className={`grid gap-4 ${
                    device === 'mobile' ? 'grid-cols-1' : 'grid-cols-2'
                  }`}
                >
                  {[
                    ['Concept & Floor Planning', 'Site study, spatial zoning, and 3D massing models.'],
                    ['Interior Architecture', 'Material boards, kitchen layouts, and custom millwork.'],
                    ['Hospitality Spaces', 'Boutique cottages, reception lounges, and dining pavilions.'],
                    ['Project Supervision', 'Vendor coordination, milestone tracking, and quality checks.'],
                  ].map(([title, desc]) => (
                    <div
                      key={title}
                      className="rounded-lg border border-border-corporate p-4 bg-[#F9F8FD]"
                    >
                      <h3 className="text-sm font-semibold text-graphite">{title}</h3>
                      <p className="text-xs text-secondary-text mt-1">{desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activePage === 'about' && (
              <div className="space-y-4 max-w-2xl">
                <h2 className="text-lg sm:text-2xl font-bold text-graphite">
                  About Kaveri Studio (Sample)
                </h2>
                <p className="text-xs sm:text-sm text-secondary-text leading-relaxed">
                  This is a fictional business profile created to demonstrate how ThinkinIT designs fast, accessible corporate and small-business websites with clear storytelling and zero template clutter.
                </p>
                <div className="rounded-lg border border-border-corporate p-4 bg-[#F9F8FD] text-xs text-graphite">
                  <strong>Why businesses choose custom websites:</strong> Faster load times, clear local SEO structure, mobile-first navigation, and direct WhatsApp or enquiry forms.
                </div>
              </div>
            )}

            {activePage === 'contact' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h2 className="text-lg sm:text-xl font-bold text-graphite">
                    Sample Contact Page
                  </h2>
                  <p className="text-xs text-secondary-text">
                    Simulated enquiry form — no data is transmitted or stored.
                  </p>
                  <div className="space-y-2 text-xs text-secondary-text pt-1">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-brand-violet" aria-hidden="true" />
                      <span>Kalpetta, Wayanad (Sample Location)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-brand-violet" aria-hidden="true" />
                      <span>+91 98765 00000 (Sample)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-brand-violet" aria-hidden="true" />
                      <span>hello@kaveristudio.example</span>
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border border-border-corporate p-4 bg-[#F9F8FD] space-y-3">
                  {enquirySent ? (
                    <div className="flex items-center gap-2 text-xs font-medium text-[#027A48]">
                      <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Sample enquiry previewed locally! Click Reset Demo to test again.</span>
                    </div>
                  ) : (
                    <>
                      <div>
                        <label className="block text-[11px] font-medium text-graphite mb-1">
                          Your Name (Sample)
                        </label>
                        <input
                          type="text"
                          defaultValue="Aravind Kumar"
                          className="w-full rounded border border-border-corporate bg-white px-2.5 py-1.5 text-xs text-graphite"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-graphite mb-1">
                          Project Type
                        </label>
                        <select className="w-full rounded border border-border-corporate bg-white px-2.5 py-1.5 text-xs text-graphite">
                          <option>Residential Architecture</option>
                          <option>Turnkey Interiors</option>
                        </select>
                      </div>
                      <button
                        type="button"
                        onClick={() => setEnquirySent(true)}
                        className="w-full py-2 rounded-md bg-graphite hover:bg-graphite-secondary text-white text-xs font-semibold cursor-pointer transition-colors"
                      >
                        Preview Enquiry Confirmation
                      </button>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </SoftwareDemoFrame>
  );
};
