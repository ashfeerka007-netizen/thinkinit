import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ThinkinITLogo } from './ThinkinITLogo';
import { 
  ChevronDown, 
  Sparkles, 
  Menu, 
  X, 
  Layers, 
  Store, 
  Cpu, 
  Smartphone, 
  Calendar, 
  Scissors, 
  Shirt, 
  Dumbbell, 
  Stethoscope, 
  GraduationCap, 
  KeyRound, 
  Building2, 
  LayoutDashboard,
  Zap,
  ArrowRight
} from 'lucide-react';

interface NavbarProps {
  onOpenDemo: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenDemo }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<'products' | 'solutions' | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-brand-dark/85 backdrop-blur-xl border-b border-brand-border/80 py-3 shadow-glass'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <ThinkinITLogo size="md" />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-brand-card/60 backdrop-blur-md px-4 py-1.5 rounded-full border border-brand-border/60">
            {/* Products Mega Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('products')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${activeDropdown === 'products' || location.pathname.startsWith('/products') ? 'text-brand-primary bg-brand-primary/10' : 'text-slate-300 hover:text-white'}`}>
                Products <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === 'products' ? 'rotate-180 text-brand-primary' : ''}`} />
              </button>

              {activeDropdown === 'products' && (
                <div className="absolute top-full left-0 mt-2 w-[520px] bg-brand-card/95 backdrop-blur-2xl border border-brand-border rounded-2xl p-4 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200 grid grid-cols-2 gap-3">
                  <Link to="/products#marketplace" className="p-3 rounded-xl hover:bg-brand-dark/80 transition-colors flex items-start gap-3 group">
                    <div className="p-2 rounded-lg bg-brand-primary/20 text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-colors">
                      <Store className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white group-hover:text-brand-primary transition-colors">Hyperlocal Marketplace</h4>
                      <p className="text-[11px] text-slate-400 mt-0.5">Multi-vendor local ecosystem</p>
                    </div>
                  </Link>

                  <Link to="/products#whitelabel" className="p-3 rounded-xl hover:bg-brand-dark/80 transition-colors flex items-start gap-3 group">
                    <div className="p-2 rounded-lg bg-brand-accent/20 text-brand-accent group-hover:bg-brand-accent group-hover:text-white transition-colors">
                      <Smartphone className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white group-hover:text-brand-accent transition-colors">White-Label SaaS</h4>
                      <p className="text-[11px] text-slate-400 mt-0.5">Branded native mobile & web apps</p>
                    </div>
                  </Link>

                  <Link to="/products#erp" className="p-3 rounded-xl hover:bg-brand-dark/80 transition-colors flex items-start gap-3 group">
                    <div className="p-2 rounded-lg bg-brand-secondary/20 text-brand-secondary group-hover:bg-brand-secondary group-hover:text-white transition-colors">
                      <Layers className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white group-hover:text-brand-secondary transition-colors">Business Management ERP</h4>
                      <p className="text-[11px] text-slate-400 mt-0.5">Inventory, staff, billing & CRM</p>
                    </div>
                  </Link>

                  <Link to="/products#ai-assistant" className="p-3 rounded-xl hover:bg-brand-dark/80 transition-colors flex items-start gap-3 group">
                    <div className="p-2 rounded-lg bg-brand-highlight/20 text-brand-highlight group-hover:bg-brand-highlight group-hover:text-brand-dark transition-colors">
                      <Cpu className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white group-hover:text-brand-highlight transition-colors">AI Business Platform</h4>
                      <p className="text-[11px] text-slate-400 mt-0.5">AI chat assistant & predictive analytics</p>
                    </div>
                  </Link>

                  <div className="col-span-2 p-3 bg-brand-dark/90 rounded-xl border border-brand-border/60 flex items-center justify-between">
                    <span className="text-xs text-slate-300">Explore all platform capabilities & pricing</span>
                    <Link to="/products" className="text-xs font-semibold text-brand-primary flex items-center gap-1 hover:underline">
                      View All <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Solutions Mega Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('solutions')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${activeDropdown === 'solutions' || location.pathname.startsWith('/solutions') ? 'text-brand-primary bg-brand-primary/10' : 'text-slate-300 hover:text-white'}`}>
                Solutions <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === 'solutions' ? 'rotate-180 text-brand-primary' : ''}`} />
              </button>

              {activeDropdown === 'solutions' && (
                <div className="absolute top-full left-0 mt-2 w-[560px] bg-brand-card/95 backdrop-blur-2xl border border-brand-border rounded-2xl p-4 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200 grid grid-cols-3 gap-2">
                  <Link to="/solutions?ind=barber" className="p-2.5 rounded-xl hover:bg-brand-dark/80 transition-colors flex items-center gap-2.5 text-xs text-slate-200 hover:text-brand-primary font-medium">
                    <Scissors className="w-4 h-4 text-brand-primary" /> Barber & Salons
                  </Link>

                  <Link to="/solutions?ind=laundry" className="p-2.5 rounded-xl hover:bg-brand-dark/80 transition-colors flex items-center gap-2.5 text-xs text-slate-200 hover:text-brand-primary font-medium">
                    <Shirt className="w-4 h-4 text-brand-accent" /> Laundry Services
                  </Link>

                  <Link to="/solutions?ind=gym" className="p-2.5 rounded-xl hover:bg-brand-dark/80 transition-colors flex items-center gap-2.5 text-xs text-slate-200 hover:text-brand-primary font-medium">
                    <Dumbbell className="w-4 h-4 text-brand-highlight" /> Gyms & Fitness
                  </Link>

                  <Link to="/solutions?ind=healthcare" className="p-2.5 rounded-xl hover:bg-brand-dark/80 transition-colors flex items-center gap-2.5 text-xs text-slate-200 hover:text-brand-primary font-medium">
                    <Stethoscope className="w-4 h-4 text-rose-400" /> Healthcare Clinics
                  </Link>

                  <Link to="/solutions?ind=education" className="p-2.5 rounded-xl hover:bg-brand-dark/80 transition-colors flex items-center gap-2.5 text-xs text-slate-200 hover:text-brand-primary font-medium">
                    <GraduationCap className="w-4 h-4 text-sky-400" /> Education & Tutors
                  </Link>

                  <Link to="/solutions?ind=rental" className="p-2.5 rounded-xl hover:bg-brand-dark/80 transition-colors flex items-center gap-2.5 text-xs text-slate-200 hover:text-brand-primary font-medium">
                    <KeyRound className="w-4 h-4 text-amber-400" /> Rental & Equipment
                  </Link>

                  <Link to="/solutions?ind=hospitality" className="p-2.5 rounded-xl hover:bg-brand-dark/80 transition-colors flex items-center gap-2.5 text-xs text-slate-200 hover:text-brand-primary font-medium">
                    <Building2 className="w-4 h-4 text-emerald-400" /> Hospitality & Stay
                  </Link>

                  <Link to="/solutions?ind=construction" className="p-2.5 rounded-xl hover:bg-brand-dark/80 transition-colors flex items-center gap-2.5 text-xs text-slate-200 hover:text-brand-primary font-medium">
                    <Zap className="w-4 h-4 text-violet-400" /> Construction & Contracting
                  </Link>

                  <Link to="/solutions" className="p-2.5 rounded-xl bg-brand-primary/10 hover:bg-brand-primary/20 text-brand-primary flex items-center justify-center text-xs font-semibold">
                    View All 10+ Industries →
                  </Link>
                </div>
              )}
            </div>

            <Link 
              to="/services" 
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${location.pathname === '/services' ? 'text-brand-primary bg-brand-primary/10' : 'text-slate-300 hover:text-white'}`}
            >
              Services
            </Link>

            <Link 
              to="/about" 
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${location.pathname === '/about' ? 'text-brand-primary bg-brand-primary/10' : 'text-slate-300 hover:text-white'}`}
            >
              About
            </Link>

            <Link 
              to="/careers" 
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${location.pathname === '/careers' ? 'text-brand-primary bg-brand-primary/10' : 'text-slate-300 hover:text-white'}`}
            >
              Careers
            </Link>

            <Link 
              to="/blog" 
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${location.pathname === '/blog' ? 'text-brand-primary bg-brand-primary/10' : 'text-slate-300 hover:text-white'}`}
            >
              Blog
            </Link>

            <Link 
              to="/contact" 
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${location.pathname === '/contact' ? 'text-brand-primary bg-brand-primary/10' : 'text-slate-300 hover:text-white'}`}
            >
              Contact
            </Link>
          </nav>

          {/* Action Buttons Right */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              to="/admin"
              className="px-3.5 py-2 text-xs font-medium text-slate-300 hover:text-white border border-brand-border/80 rounded-xl hover:border-brand-primary/50 transition-colors flex items-center gap-1.5"
            >
              <LayoutDashboard className="w-3.5 h-3.5 text-brand-accent" /> Admin CMS
            </Link>

            <button
              onClick={onOpenDemo}
              className="relative group px-4 py-2 bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent text-white text-xs font-bold rounded-xl shadow-glow-primary hover:scale-[1.03] active:scale-95 transition-all duration-200 flex items-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Book Demo</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={onOpenDemo}
              className="px-3 py-1.5 bg-brand-primary text-white text-xs font-bold rounded-lg sm:hidden"
            >
              Book Demo
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-300 hover:text-white rounded-xl bg-brand-card border border-brand-border"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-brand-card/98 backdrop-blur-2xl border-b border-brand-border px-4 py-6 mt-3 space-y-4 animate-in slide-in-from-top duration-300">
          <div className="flex flex-col gap-2">
            <Link to="/products" className="px-4 py-3 rounded-xl bg-brand-dark/60 text-slate-100 font-semibold text-sm flex items-center justify-between">
              <span>Products Portfolio</span>
              <ChevronDown className="-rotate-90 w-4 h-4 text-brand-primary" />
            </Link>
            <Link to="/solutions" className="px-4 py-3 rounded-xl bg-brand-dark/60 text-slate-100 font-semibold text-sm flex items-center justify-between">
              <span>Industry Solutions</span>
              <ChevronDown className="-rotate-90 w-4 h-4 text-brand-accent" />
            </Link>
            <Link to="/services" className="px-4 py-3 rounded-xl bg-brand-dark/60 text-slate-100 font-semibold text-sm">Services</Link>
            <Link to="/about" className="px-4 py-3 rounded-xl bg-brand-dark/60 text-slate-100 font-semibold text-sm">About ThinkinIT</Link>
            <Link to="/careers" className="px-4 py-3 rounded-xl bg-brand-dark/60 text-slate-100 font-semibold text-sm">Careers & Jobs</Link>
            <Link to="/blog" className="px-4 py-3 rounded-xl bg-brand-dark/60 text-slate-100 font-semibold text-sm">Blog & Insights</Link>
            <Link to="/contact" className="px-4 py-3 rounded-xl bg-brand-dark/60 text-slate-100 font-semibold text-sm">Contact Us</Link>
            <Link to="/admin" className="px-4 py-3 rounded-xl bg-brand-primary/20 text-brand-primary font-semibold text-sm flex items-center gap-2">
              <LayoutDashboard className="w-4 h-4" /> Admin CMS Preview
            </Link>
          </div>

          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenDemo();
            }}
            className="w-full py-3 bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent text-white font-bold rounded-xl shadow-glow-primary"
          >
            Schedule a Demo Now
          </button>
        </div>
      )}
    </header>
  );
};
