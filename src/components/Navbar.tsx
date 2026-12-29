import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ThinkinITLogo } from './ThinkinITLogo';
import { 
  ChevronDown, 
  Sparkles, 
  Menu, 
  X, 
  Dumbbell, 
  Scissors, 
  Calculator, 
  Code2, 
  Terminal, 
  ArrowRight
} from 'lucide-react';

interface NavbarProps {
  onOpenDemo: (productOrTopic?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenDemo }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<'products' | 'training' | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<{ products: boolean; training: boolean }>({
    products: false,
    training: false
  });
  
  const navRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu and dropdowns on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  const toggleDropdown = (dropdown: 'products' | 'training') => {
    setActiveDropdown((prev) => (prev === dropdown ? null : dropdown));
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#060919]/95 backdrop-blur-xl border-b border-white/[0.08] py-2.5 shadow-glass'
          : 'bg-[#060919]/40 backdrop-blur-md py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={navRef}>
        <div className="flex items-center justify-between gap-4">
          {/* Logo Left - Enlarged */}
          <Link to="/" className="flex items-center flex-shrink-0">
            <ThinkinITLogo size="lg" showTagline={true} />
          </Link>

          {/* Minimal Desktop Navigation Bar - Centered */}
          <nav className="hidden lg:flex items-center gap-1.5 bg-[#0c1228]/85 backdrop-blur-xl px-4 py-1.5 rounded-full border border-white/[0.1] shadow-lg">
            <Link 
              to="/" 
              className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all ${
                location.pathname === '/' 
                  ? 'text-white bg-white/10' 
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Home
            </Link>

            <Link 
              to="/about" 
              className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all ${
                location.pathname === '/about' 
                  ? 'text-white bg-white/10' 
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              About
            </Link>

            {/* Minimal Products Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('products')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button 
                type="button"
                onClick={() => toggleDropdown('products')}
                aria-expanded={activeDropdown === 'products'}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                  activeDropdown === 'products' || location.pathname.startsWith('/products') 
                    ? 'text-white bg-white/10' 
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <span>Products</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 text-slate-400 ${activeDropdown === 'products' ? 'rotate-180 text-white' : ''}`} />
              </button>

              {/* Solid High-Contrast Dropdown Menu Container */}
              {activeDropdown === 'products' && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-72 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="bg-[#090D24] border border-white/[0.16] rounded-2xl p-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.9)] ring-1 ring-white/[0.08] space-y-1">
                    <Link 
                      to="/products#gym" 
                      onClick={() => setActiveDropdown(null)}
                      className="p-2.5 rounded-xl hover:bg-white/[0.08] transition-colors flex items-center gap-3 group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center flex-shrink-0 group-hover:bg-purple-500 group-hover:text-white transition-colors">
                        <Dumbbell className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-semibold text-slate-100 group-hover:text-white truncate">Gym Management</h4>
                        <p className="text-[11px] text-slate-400 truncate">Memberships & Biometrics</p>
                      </div>
                    </Link>

                    <Link 
                      to="/products#salon" 
                      onClick={() => setActiveDropdown(null)}
                      className="p-2.5 rounded-xl hover:bg-white/[0.08] transition-colors flex items-center gap-3 group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center flex-shrink-0 group-hover:bg-cyan-500 group-hover:text-black transition-colors">
                        <Scissors className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-semibold text-slate-100 group-hover:text-white truncate">Salon Queue System</h4>
                        <p className="text-[11px] text-slate-400 truncate">Live Tokens & Waitlists</p>
                      </div>
                    </Link>

                    <Link 
                      to="/products#accounting" 
                      onClick={() => setActiveDropdown(null)}
                      className="p-2.5 rounded-xl hover:bg-white/[0.08] transition-colors flex items-center gap-3 group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0 group-hover:bg-emerald-500 group-hover:text-black transition-colors">
                        <Calculator className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-semibold text-slate-100 group-hover:text-white truncate">Retail Accounting</h4>
                        <p className="text-[11px] text-slate-400 truncate">GST Invoicing & POS</p>
                      </div>
                    </Link>

                    <div className="pt-2 border-t border-white/[0.08] px-2.5 pb-1">
                      <Link 
                        to="/products" 
                        onClick={() => setActiveDropdown(null)}
                        className="text-[11px] font-medium text-brand-cyan hover:text-white flex items-center justify-between"
                      >
                        <span>All Products Overview</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Minimal Training Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('training')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button 
                type="button"
                onClick={() => toggleDropdown('training')}
                aria-expanded={activeDropdown === 'training'}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                  activeDropdown === 'training' || location.pathname.startsWith('/training') 
                    ? 'text-white bg-white/10' 
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <span>Training</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 text-slate-400 ${activeDropdown === 'training' ? 'rotate-180 text-white' : ''}`} />
              </button>

              {/* Solid High-Contrast Dropdown Menu Container */}
              {activeDropdown === 'training' && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-72 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="bg-[#090D24] border border-white/[0.16] rounded-2xl p-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.9)] ring-1 ring-white/[0.08] space-y-1">
                    <Link 
                      to="/training#mern" 
                      onClick={() => setActiveDropdown(null)}
                      className="p-2.5 rounded-xl hover:bg-white/[0.08] transition-colors flex items-center gap-3 group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-brand-primary/20 text-brand-primary flex items-center justify-center flex-shrink-0 group-hover:bg-brand-primary group-hover:text-white transition-colors">
                        <Code2 className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-semibold text-slate-100 group-hover:text-white truncate">MERN Stack Track</h4>
                        <p className="text-[11px] text-slate-400 truncate">React, Node, Express, Mongo</p>
                      </div>
                    </Link>

                    <Link 
                      to="/training#python" 
                      onClick={() => setActiveDropdown(null)}
                      className="p-2.5 rounded-xl hover:bg-white/[0.08] transition-colors flex items-center gap-3 group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center flex-shrink-0 group-hover:bg-amber-500 group-hover:text-black transition-colors">
                        <Terminal className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-semibold text-slate-100 group-hover:text-white truncate">Python Track</h4>
                        <p className="text-[11px] text-slate-400 truncate">FastAPI, Django, PostgreSQL</p>
                      </div>
                    </Link>

                    <div className="pt-2 border-t border-white/[0.08] px-2.5 pb-1">
                      <Link 
                        to="/training" 
                        onClick={() => setActiveDropdown(null)}
                        className="text-[11px] font-medium text-brand-accent hover:text-white flex items-center justify-between"
                      >
                        <span>Syllabus & Batch Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link 
              to="/services" 
              className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all ${
                location.pathname === '/services' 
                  ? 'text-white bg-white/10' 
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Services
            </Link>

            <Link 
              to="/contact" 
              className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all ${
                location.pathname === '/contact' 
                  ? 'text-white bg-white/10' 
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Action Button Right */}
          <div className="hidden sm:flex items-center flex-shrink-0">
            <button
              onClick={() => onOpenDemo('General Inquiry')}
              className="px-5 py-2.5 bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-cyan hover:opacity-95 text-white text-xs font-bold rounded-full shadow-glow-primary hover:scale-[1.02] active:scale-95 transition-all cursor-pointer flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-brand-highlight" />
              <span>Get in Touch</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => onOpenDemo('General Inquiry')}
              className="px-3.5 py-2 bg-gradient-to-r from-brand-primary to-brand-cyan text-white text-xs font-bold rounded-full sm:hidden"
            >
              Contact
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 text-slate-300 hover:text-white rounded-xl bg-[#0b1026] border border-white/10 cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Offcanvas Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#090D24] border-b border-white/10 px-4 py-5 mt-2 space-y-3 animate-in slide-in-from-top duration-200 max-h-[85vh] overflow-y-auto shadow-2xl">
          <div className="flex flex-col gap-1.5">
            <Link 
              to="/" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3.5 py-2.5 rounded-lg bg-white/[0.04] text-slate-100 font-semibold text-xs flex items-center justify-between"
            >
              <span>Home</span>
            </Link>
            <Link 
              to="/about" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3.5 py-2.5 rounded-lg bg-white/[0.04] text-slate-100 font-semibold text-xs flex items-center justify-between"
            >
              <span>About ThinkinIT</span>
            </Link>

            {/* Mobile Products Accordion */}
            <div className="p-3 rounded-lg bg-white/[0.04] space-y-2">
              <button
                type="button"
                onClick={() => setMobileExpanded(p => ({ ...p, products: !p.products }))}
                className="w-full flex items-center justify-between text-xs font-semibold text-slate-200"
              >
                <span>Products (3)</span>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${mobileExpanded.products ? 'rotate-180' : ''}`} />
              </button>
              
              {mobileExpanded.products && (
                <div className="space-y-1.5 pl-2 pt-1.5 border-t border-white/[0.06]">
                  <Link 
                    to="/products#gym" 
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-xs text-slate-300 py-1 hover:text-white flex items-center gap-2"
                  >
                    <Dumbbell className="w-3.5 h-3.5 text-purple-400" /> Gym Management
                  </Link>
                  <Link 
                    to="/products#salon" 
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-xs text-slate-300 py-1 hover:text-white flex items-center gap-2"
                  >
                    <Scissors className="w-3.5 h-3.5 text-cyan-400" /> Salon Queue System
                  </Link>
                  <Link 
                    to="/products#accounting" 
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-xs text-slate-300 py-1 hover:text-white flex items-center gap-2"
                  >
                    <Calculator className="w-3.5 h-3.5 text-emerald-400" /> Retail Accounting
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile Training Accordion */}
            <div className="p-3 rounded-lg bg-white/[0.04] space-y-2">
              <button
                type="button"
                onClick={() => setMobileExpanded(p => ({ ...p, training: !p.training }))}
                className="w-full flex items-center justify-between text-xs font-semibold text-slate-200"
              >
                <span>Training Tracks (2)</span>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${mobileExpanded.training ? 'rotate-180' : ''}`} />
              </button>
              
              {mobileExpanded.training && (
                <div className="space-y-1.5 pl-2 pt-1.5 border-t border-white/[0.06]">
                  <Link 
                    to="/training#mern" 
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-xs text-slate-300 py-1 hover:text-white flex items-center gap-2"
                  >
                    <Code2 className="w-3.5 h-3.5 text-brand-primary" /> MERN Stack Track
                  </Link>
                  <Link 
                    to="/training#python" 
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-xs text-slate-300 py-1 hover:text-white flex items-center gap-2"
                  >
                    <Terminal className="w-3.5 h-3.5 text-amber-400" /> Python Development Track
                  </Link>
                </div>
              )}
            </div>

            <Link 
              to="/services" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3.5 py-2.5 rounded-lg bg-white/[0.04] text-slate-100 font-semibold text-xs"
            >
              Services
            </Link>
            <Link 
              to="/contact" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3.5 py-2.5 rounded-lg bg-white/[0.04] text-slate-100 font-semibold text-xs"
            >
              Contact
            </Link>
          </div>

          <div className="pt-2.5 border-t border-white/[0.08]">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDemo('General Inquiry');
              }}
              className="w-full py-3 bg-gradient-to-r from-brand-primary to-brand-cyan text-white font-bold rounded-full shadow-glow-primary text-xs cursor-pointer"
            >
              Get in Touch
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
