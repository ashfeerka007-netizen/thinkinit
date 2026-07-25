import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ThinkinITLogo } from './ThinkinITLogo';
import { Send, Check, Linkedin, Github, MessageSquare, ArrowUpRight, ShieldCheck, Globe, Heart } from 'lucide-react';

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
    <footer className="relative bg-brand-dark border-t border-brand-border pt-16 pb-12 overflow-hidden">
      {/* Background glow graphics */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-primary/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-accent/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16 border-b border-brand-border/60">
          {/* Col 1: Brand & Mission */}
          <div className="lg:col-span-2 space-y-4">
            <ThinkinITLogo size="lg" />
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Building the digital future of local businesses through AI-powered software platforms, hyperlocal marketplaces, and white-label SaaS infrastructure.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-brand-card border border-brand-border flex items-center justify-center text-slate-300 hover:text-brand-primary hover:border-brand-primary/50 transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>

              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-brand-card border border-brand-border flex items-center justify-center text-slate-300 hover:text-brand-accent hover:border-brand-accent/50 transition-all"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>

              <a
                href="https://wa.me/15550192834"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-brand-card border border-brand-border flex items-center justify-center text-slate-300 hover:text-emerald-400 hover:border-emerald-400/50 transition-all"
                aria-label="WhatsApp"
              >
                <MessageSquare className="w-5 h-5" />
              </a>
            </div>

            {/* Security Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-brand-card/80 border border-brand-border text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4 text-brand-accent" />
              <span>SOC2 Compliant & Enterprise Encrypted</span>
            </div>
          </div>

          {/* Col 2: Platform Products */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-sm text-white uppercase tracking-wider">Products</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/products#marketplace" className="text-slate-400 hover:text-white transition-colors flex items-center gap-1">
                  Hyperlocal Marketplace
                </Link>
              </li>
              <li>
                <Link to="/products#whitelabel" className="text-slate-400 hover:text-white transition-colors flex items-center gap-1">
                  White Label Business Apps
                </Link>
              </li>
              <li>
                <Link to="/products#erp" className="text-slate-400 hover:text-white transition-colors flex items-center gap-1">
                  Business ERP & CRM
                </Link>
              </li>
              <li>
                <Link to="/products#booking" className="text-slate-400 hover:text-white transition-colors flex items-center gap-1">
                  Smart Booking Engine
                </Link>
              </li>
              <li>
                <Link to="/products#ai-assistant" className="text-slate-400 hover:text-white transition-colors flex items-center gap-1">
                  AI Business Assistant
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Vertical Solutions */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-sm text-white uppercase tracking-wider">Solutions</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/solutions?ind=barber" className="text-slate-400 hover:text-white transition-colors">Barber & Salon ERP</Link>
              </li>
              <li>
                <Link to="/solutions?ind=laundry" className="text-slate-400 hover:text-white transition-colors">Laundry & Dry Clean</Link>
              </li>
              <li>
                <Link to="/solutions?ind=gym" className="text-slate-400 hover:text-white transition-colors">Gym & Fitness Tech</Link>
              </li>
              <li>
                <Link to="/solutions?ind=healthcare" className="text-slate-400 hover:text-white transition-colors">Healthcare & Clinic CRM</Link>
              </li>
              <li>
                <Link to="/solutions?ind=education" className="text-slate-400 hover:text-white transition-colors">Education & Tutoring</Link>
              </li>
              <li>
                <Link to="/solutions?ind=rental" className="text-slate-400 hover:text-white transition-colors">Rental & Hospitality</Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter & Company */}
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-sm text-white uppercase tracking-wider">Stay Updated</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Get monthly updates on AI software innovations and hyperlocal marketplace trends.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Enter work email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-brand-card border border-brand-border rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-primary"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1.5 p-1.5 bg-brand-primary hover:bg-brand-secondary text-white rounded-lg transition-colors"
                  aria-label="Subscribe"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
              {subscribed && (
                <p className="text-[11px] text-brand-accent flex items-center gap-1 animate-in fade-in">
                  <Check className="w-3 h-3" /> Subscribed successfully!
                </p>
              )}
            </form>

            <div className="pt-2 space-y-1 text-xs">
              <p><Link to="/careers" className="text-brand-primary font-semibold hover:underline">We are hiring! Explore open roles →</Link></p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} ThinkinIT Technologies Pvt Ltd. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-6">
            <Link to="/contact" className="hover:text-slate-300 transition-colors">Privacy Policy</Link>
            <Link to="/contact" className="hover:text-slate-300 transition-colors">Terms of Service</Link>
            <Link to="/contact" className="hover:text-slate-300 transition-colors">Security Overview</Link>
            <Link to="/admin" className="hover:text-slate-300 transition-colors">CMS Login</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
