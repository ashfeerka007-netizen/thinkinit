import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ThinkinITLogo } from './ThinkinITLogo';
import { Send, Check, Dumbbell, Scissors, Calculator, Code2, Terminal, ShieldCheck, Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="relative bg-[#040612] border-t border-brand-border pt-16 pb-10 overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-primary/10 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-[450px] h-[450px] bg-brand-cyan/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-brand-border/60">
          {/* Col 1: Brand Wordmark & Abstract */}
          <div className="lg:col-span-2 space-y-4">
            <ThinkinITLogo size="lg" showTagline={true} />
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm pt-2">
              ThinkinIT Technologies is a premier B2B software engineering firm delivering modern business automation solutions, in-house SaaS platforms, and hands-on software development training programs.
            </p>

            <div className="space-y-2 pt-2 text-xs text-slate-300">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-cyan" />
                <span>contact@thinkinit.in</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-accent" />
                <span>+91 94000 00000 / Business Inquiries</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-brand-primary" />
                <span>India • Remote Global Delivery</span>
              </div>
            </div>

            <div className="pt-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0E1430] border border-brand-border text-[11px] text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-brand-accent" />
                <span>Enterprise Grade Security & High Availability</span>
              </div>
            </div>
          </div>

          {/* Col 2: Products */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-white">In-House Products</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link to="/products#gym" className="text-slate-400 hover:text-white transition-colors flex items-center gap-1.5">
                  <Dumbbell className="w-3.5 h-3.5 text-purple-400" />
                  <span>Gym Management</span>
                </Link>
              </li>
              <li>
                <Link to="/products#salon" className="text-slate-400 hover:text-white transition-colors flex items-center gap-1.5">
                  <Scissors className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Salon Queue System</span>
                </Link>
              </li>
              <li>
                <Link to="/products#accounting" className="text-slate-400 hover:text-white transition-colors flex items-center gap-1.5">
                  <Calculator className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Retail Accounting</span>
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-brand-cyan hover:underline transition-colors flex items-center gap-1 text-[11px] pt-1">
                  <span>View All Features</span>
                  <ArrowUpRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Coding Training */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-white">Tech Education</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link to="/training#mern" className="text-slate-400 hover:text-white transition-colors flex items-center gap-1.5">
                  <Code2 className="w-3.5 h-3.5 text-brand-primary" />
                  <span>MERN Stack Track</span>
                </Link>
              </li>
              <li>
                <Link to="/training#python" className="text-slate-400 hover:text-white transition-colors flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-amber-400" />
                  <span>Python Development</span>
                </Link>
              </li>
              <li>
                <Link to="/training#hands-on" className="text-slate-400 hover:text-white transition-colors">
                  Basics to Expert Tracks
                </Link>
              </li>
              <li>
                <Link to="/training#curriculum" className="text-slate-400 hover:text-white transition-colors">
                  Live Project Mentorship
                </Link>
              </li>
              <li>
                <Link to="/training" className="text-brand-accent hover:underline transition-colors flex items-center gap-1 text-[11px] pt-1">
                  <span>Course Syllabus & Fees</span>
                  <ArrowUpRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter & Quick Links */}
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-white">Stay Updated</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Subscribe to updates regarding new product rollouts, software automation tips, and training batches.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Enter business email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#0E1430] border border-brand-border rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-primary"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1.5 p-1.5 bg-gradient-to-r from-brand-primary to-brand-cyan hover:opacity-90 text-white rounded-lg transition-colors"
                  aria-label="Subscribe"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
              {subscribed && (
                <p className="text-[11px] text-brand-accent flex items-center gap-1 animate-in fade-in">
                  <Check className="w-3 h-3" /> Thank you for subscribing!
                </p>
              )}
            </form>

            <div className="pt-2 space-y-1.5 text-xs">
              <Link to="/services" className="text-slate-400 hover:text-white block transition-colors">Custom Software Development</Link>
              <Link to="/contact" className="text-slate-400 hover:text-white block transition-colors">Book a Free Consultation</Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar — Strict Requirement: ThinkinIT Technologies credit line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} ThinkinIT Technologies. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-6">
            <Link to="/about" className="hover:text-white transition-colors">About</Link>
            <Link to="/products" className="hover:text-white transition-colors">Products</Link>
            <Link to="/training" className="hover:text-white transition-colors">Training</Link>
            <Link to="/services" className="hover:text-white transition-colors">Services</Link>
            <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
