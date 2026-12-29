import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react';
import { mainNavigation } from '@/data/navigation';
import { IconMap } from '@/components/common/IconMap';

interface HeaderProps {
  currentPath: string;
}

export const Header: React.FC<HeaderProps> = ({ currentPath }) => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<Record<string, boolean>>({});
  const headerRef = useRef<HTMLElement>(null);

  const normalizePath = (path: string) => (path === '/' ? '/' : path.replace(/\/+$/, '') + '/');
  const activePath = normalizePath(currentPath);

  const isActive = (href: string) => {
    const target = normalizePath(href);
    if (target === '/') return activePath === '/';
    return activePath.startsWith(target);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const toggleDropdown = (label: string) => {
    setOpenDropdown((prev) => (prev === label ? null : label));
  };

  const toggleMobileGroup = (label: string) => {
    setMobileExpanded((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-border-slate"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Brand Logo */}
          <a
            href="/"
            className="flex items-center gap-3 shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-brand-blue"
            aria-label="ThinkinIT Technologies Home"
          >
            <img
              src="/images/brand/logo.png"
              alt="ThinkinIT Technologies"
              width="160"
              height="52"
              className="h-10 lg:h-12 w-auto object-contain"
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {mainNavigation.map((item) => {
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const isOpen = openDropdown === item.label;
              const active = isActive(item.href);

              if (!hasChildren) {
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                      active
                        ? 'text-brand-blue bg-blue-50/80'
                        : 'text-text-primary hover:text-brand-blue hover:bg-surface-cloud'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              }

              return (
                <div key={item.label} className="relative">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`dropdown-${item.label.toLowerCase()}`}
                    onClick={() => toggleDropdown(item.label)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                      active || isOpen
                        ? 'text-brand-blue bg-blue-50/80'
                        : 'text-text-primary hover:text-brand-blue hover:bg-surface-cloud'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && item.children && (
                    <div
                      id={`dropdown-${item.label.toLowerCase()}`}
                      className="absolute left-0 top-full mt-2 w-80 bg-white rounded-2xl shadow-xl border border-border-slate p-2 z-50"
                      role="region"
                      aria-label={`${item.label} submenu`}
                    >
                      <div className="space-y-1">
                        {item.children.map((child) => (
                          <a
                            key={child.href + child.label}
                            href={child.href}
                            onClick={() => setOpenDropdown(null)}
                            className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-surface-cloud transition-colors group"
                          >
                            <div className="mt-0.5 p-2 rounded-lg bg-blue-50 text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-colors shrink-0">
                              <IconMap name={child.iconName} className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-sm font-semibold text-text-primary group-hover:text-brand-blue transition-colors">
                                {child.label}
                              </div>
                              <div className="text-xs text-text-secondary line-clamp-2 mt-0.5">
                                {child.description}
                              </div>
                            </div>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Desktop CTA & Mobile Menu Button */}
          <div className="flex items-center gap-3">
            <a
              href="/get-a-quote/"
              className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-blue hover:bg-brand-blue-hover text-white text-sm font-semibold shadow-sm transition-colors"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-border-slate text-text-primary hover:bg-surface-cloud transition-colors"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-navy/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer Panel */}
          <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-white shadow-2xl flex flex-col overflow-hidden">
            <div className="flex items-center justify-between px-5 h-16 border-b border-border-slate shrink-0">
              <img
                src="/images/brand/logo.png"
                alt="ThinkinIT Technologies"
                width="136"
                height="44"
                className="h-9 w-auto object-contain"
              />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-border-slate text-text-primary hover:bg-surface-cloud"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <nav
              className="flex-1 overflow-y-auto px-4 py-5 space-y-1.5"
              aria-label="Mobile navigation links"
            >
              {mainNavigation.map((item) => {
                const hasChildren = Boolean(item.children && item.children.length > 0);
                const expanded = Boolean(mobileExpanded[item.label]);

                if (!hasChildren) {
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center min-h-[44px] px-3.5 py-2.5 rounded-xl text-base font-medium transition-colors ${
                        isActive(item.href)
                          ? 'bg-blue-50 text-brand-blue'
                          : 'text-text-primary hover:bg-surface-cloud'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                }

                return (
                  <div key={item.label} className="rounded-xl border border-border-slate/80 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => toggleMobileGroup(item.label)}
                      aria-expanded={expanded}
                      className="w-full flex items-center justify-between min-h-[44px] px-3.5 py-2.5 text-base font-medium text-text-primary hover:bg-surface-cloud transition-colors"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-text-secondary transition-transform ${
                          expanded ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {expanded && item.children && (
                      <div className="bg-surface-cloud px-2 py-2 space-y-1 border-t border-border-slate/60">
                        {item.children.map((child) => (
                          <a
                            key={child.href + child.label}
                            href={child.href}
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center gap-3 min-h-[44px] px-3 py-2 rounded-lg text-sm font-medium text-text-primary hover:bg-white transition-colors"
                          >
                            <IconMap name={child.iconName} className="w-4 h-4 text-brand-blue shrink-0" />
                            <span>{child.label}</span>
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            <div className="p-4 border-t border-border-slate bg-surface-cloud space-y-2.5 shrink-0">
              <a
                href="/request-demo/"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-border-slate bg-white text-text-primary text-sm font-semibold hover:bg-slate-50 transition-colors"
              >
                Request a Demo
              </a>
              <a
                href="/get-a-quote/"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-brand-blue text-white text-sm font-semibold hover:bg-brand-blue-hover transition-colors"
              >
                <span>Get a Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
