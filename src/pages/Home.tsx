import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Dumbbell, 
  Scissors, 
  Calculator, 
  Code2, 
  Terminal, 
  Layers, 
  Smartphone, 
  ShieldCheck, 
  Zap, 
  TrendingUp, 
  Clock, 
  Users, 
  Laptop, 
  BookOpen, 
  Award, 
  Check
} from 'lucide-react';

interface HomeProps {
  onOpenDemo: (productOrTopic?: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onOpenDemo }) => {
  const [pricingCycle, setPricingCycle] = useState<'monthly' | 'full'>('full');

  return (
    <div className="relative overflow-hidden bg-[#060919]">
      {/* 
        SECTION 1: HERO BANNER (Intellio Banner Layout with proper clearance & typography)
      */}
      <section className="relative min-h-[92vh] flex flex-col justify-start pt-36 sm:pt-44 md:pt-48 lg:pt-52 pb-24 overflow-hidden cyber-grid">
        {/* Ambient Gradient Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-brand-primary/15 rounded-full blur-[160px] pointer-events-none"></div>
        <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-brand-cyan/15 rounded-full blur-[140px] pointer-events-none"></div>
        <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-brand-accent/10 rounded-full blur-[140px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          {/* Tagline Badge with generous clearance below fixed header */}
          <div className="inline-flex items-center gap-2.5 px-4 sm:px-5 py-2 rounded-full bg-[#0E1430]/90 border border-brand-primary/40 shadow-glow-primary mb-8 animate-in fade-in duration-500">
            <span className="w-2 h-2 rounded-full bg-brand-cyan animate-neon-pulse"></span>
            <span className="text-xs sm:text-sm font-semibold text-slate-100">Innovate, Integrate, Elevate</span>
            <span className="text-xs sm:text-sm text-brand-cyan font-mono font-semibold">| ThinkinIT Technologies</span>
          </div>

          {/* Main Headline - Balanced Line Wrapping & Harmonious Font Sizing */}
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[64px] tracking-tight text-white max-w-5xl mx-auto leading-[1.16] mb-6">
            Empowering Local Businesses with<br className="hidden sm:inline" />{' '}
            <span className="gradient-text">Enterprise Software</span> &amp; <span className="gradient-text-cyan">Tech Education</span>
          </h1>

          {/* Formal B2B Subheading with balanced spacing and readable line-height */}
          <p className="text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed mb-10">
            ThinkinIT Technologies builds purpose-engineered software platforms for gyms, salons, and retail businesses — while mentoring the next generation of engineers through hands-on fullstack coding courses.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-lg mx-auto mb-14">
            <button
              onClick={() => onOpenDemo('Product Walkthrough')}
              className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-cyan text-white font-bold rounded-xl shadow-glow-primary hover:scale-[1.03] active:scale-95 transition-all flex items-center justify-center gap-2 group text-xs sm:text-sm cursor-pointer"
            >
              <span>Request a Demo</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <Link
              to="/training"
              className="w-full sm:w-auto px-8 py-3.5 bg-[#0E1430] hover:bg-[#151D42] border border-white/[0.12] text-slate-200 hover:text-white font-bold rounded-xl hover:border-brand-primary/50 transition-all flex items-center justify-center gap-2 shadow-lg text-xs sm:text-sm"
            >
              <Code2 className="w-4 h-4 text-brand-cyan" />
              <span>Explore Developer Training</span>
            </Link>
          </div>

          {/* Floating Feature Badges */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-14">
            <div className="px-4 py-2 rounded-full bg-[#0E1430]/90 border border-white/[0.1] text-xs font-medium text-slate-300 flex items-center gap-2 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-brand-accent"></span>
              <span>3 In-House SaaS Products</span>
            </div>
            <div className="px-4 py-2 rounded-full bg-[#0E1430]/90 border border-white/[0.1] text-xs font-medium text-slate-300 flex items-center gap-2 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-brand-primary"></span>
              <span>Hands-On MERN & Python Tracks</span>
            </div>
            <div className="px-4 py-2 rounded-full bg-[#0E1430]/90 border border-white/[0.1] text-xs font-medium text-slate-300 flex items-center gap-2 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-brand-cyan"></span>
              <span>Production-Ready Delivery</span>
            </div>
          </div>

          {/* Product Preview 3-Column Mockup Showcase */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto text-left">
            {/* Mockup 1: Gym Software */}
            <div className="glass-panel glass-panel-hover rounded-2xl p-6 border border-white/[0.08] group">
              <div className="flex items-center justify-between pb-3 border-b border-white/[0.08] mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-purple-500/20 text-purple-400">
                    <Dumbbell className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xs text-white">Gym Management</h3>
                    <p className="text-[10px] text-slate-400">Membership & Biometrics</p>
                  </div>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 font-mono">Live Demo</span>
              </div>
              <div className="bg-[#03050D] p-3.5 rounded-xl border border-white/[0.05] space-y-2 text-xs">
                <div className="flex justify-between text-[11px] text-slate-300">
                  <span>Active Members Today</span>
                  <span className="text-brand-cyan font-bold">342 Checked In</span>
                </div>
                <div className="w-full bg-[#1E294B] h-1.5 rounded-full overflow-hidden">
                  <div className="bg-purple-500 h-full w-[82%]"></div>
                </div>
                <p className="text-[10px] text-slate-400">Automated fee renewal alerts sent via WhatsApp</p>
              </div>
            </div>

            {/* Mockup 2: Salon Queue Software */}
            <div className="glass-panel glass-panel-hover rounded-2xl p-6 border border-white/[0.08] group">
              <div className="flex items-center justify-between pb-3 border-b border-white/[0.08] mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-cyan-500/20 text-cyan-400">
                    <Scissors className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xs text-white">Salon Queue System</h3>
                    <p className="text-[10px] text-slate-400">Smart Waitlist & Tokens</p>
                  </div>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-mono">Live Demo</span>
              </div>
              <div className="bg-[#03050D] p-3.5 rounded-xl border border-white/[0.05] space-y-2 text-xs">
                <div className="flex justify-between text-[11px] text-slate-300">
                  <span>Current Queue Wait Time</span>
                  <span className="text-brand-accent font-bold">~12 Mins (4 in line)</span>
                </div>
                <div className="w-full bg-[#1E294B] h-1.5 rounded-full overflow-hidden">
                  <div className="bg-cyan-400 h-full w-[65%]"></div>
                </div>
                <p className="text-[10px] text-slate-400">Customers receive live SMS token position updates</p>
              </div>
            </div>

            {/* Mockup 3: Retail Accounting Software */}
            <div className="glass-panel glass-panel-hover rounded-2xl p-6 border border-white/[0.08] group">
              <div className="flex items-center justify-between pb-3 border-b border-white/[0.08] mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
                    <Calculator className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xs text-white">Retail Accounting</h3>
                    <p className="text-[10px] text-slate-400">Billing & Inventory POS</p>
                  </div>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono">Live Demo</span>
              </div>
              <div className="bg-[#03050D] p-3.5 rounded-xl border border-white/[0.05] space-y-2 text-xs">
                <div className="flex justify-between text-[11px] text-slate-300">
                  <span>Today's Net Revenue</span>
                  <span className="text-emerald-400 font-bold">₹48,250 (114 Invoices)</span>
                </div>
                <div className="w-full bg-[#1E294B] h-1.5 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full w-[94%]"></div>
                </div>
                <p className="text-[10px] text-slate-400">Automated GST filing & low stock alerts</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 
        SECTION 2: MARQUEE TICKER STRIP
      */}
      <div className="relative py-4 bg-[#0A0E27] border-y border-white/[0.08] overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee">
          <div className="flex items-center gap-8 text-xs sm:text-sm font-heading font-extrabold uppercase tracking-widest text-slate-400">
            <span className="text-brand-cyan">INNOVATE</span>
            <span>•</span>
            <span className="text-white">INTEGRATE</span>
            <span>•</span>
            <span className="text-brand-accent">ELEVATE</span>
            <span>•</span>
            <span className="text-white">GYM MANAGEMENT SOFTWARE</span>
            <span>•</span>
            <span className="text-brand-primary">SALON QUEUE PLATFORM</span>
            <span>•</span>
            <span className="text-white">RETAIL ACCOUNTING</span>
            <span>•</span>
            <span className="text-brand-cyan">MERN STACK TRAINING</span>
            <span>•</span>
            <span className="text-brand-accent">PYTHON DEVELOPMENT</span>
            <span>•</span>
            <span className="text-white">CUSTOM SOFTWARE DEVELOPMENT</span>
            <span>•</span>
          </div>
          <div className="flex items-center gap-8 text-xs sm:text-sm font-heading font-extrabold uppercase tracking-widest text-slate-400 pl-8">
            <span className="text-brand-cyan">INNOVATE</span>
            <span>•</span>
            <span className="text-white">INTEGRATE</span>
            <span>•</span>
            <span className="text-brand-accent">ELEVATE</span>
            <span>•</span>
            <span className="text-white">GYM MANAGEMENT SOFTWARE</span>
            <span>•</span>
            <span className="text-brand-primary">SALON QUEUE PLATFORM</span>
            <span>•</span>
            <span className="text-white">RETAIL ACCOUNTING</span>
            <span>•</span>
            <span className="text-brand-cyan">MERN STACK TRAINING</span>
            <span>•</span>
            <span className="text-brand-accent">PYTHON DEVELOPMENT</span>
            <span>•</span>
            <span className="text-white">CUSTOM SOFTWARE DEVELOPMENT</span>
            <span>•</span>
          </div>
        </div>
      </div>

      {/* 
        SECTION 3: STATS & QUALITATIVE HIGHLIGHTS
      */}
      <section className="py-24 bg-[#060919] relative border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-brand-primary/10 border border-brand-primary/30 text-xs font-semibold text-brand-cyan uppercase tracking-wider mb-3">
              Institutional Excellence
            </div>
            <h2 className="font-heading font-bold text-2xl sm:text-4xl text-white">
              Engineered for Real-World Reliability & Practical Mastery
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="glass-panel p-6 rounded-2xl border border-white/[0.08] relative overflow-hidden group hover:border-brand-primary/50 transition-all">
              <div className="flex items-center justify-between mb-4">
                <span className="font-heading font-extrabold text-4xl text-brand-primary">3</span>
                <div className="p-2.5 rounded-xl bg-brand-primary/20 text-brand-cyan">
                  <Layers className="w-5 h-5" />
                </div>
              </div>
              <h3 className="font-heading font-bold text-sm text-white mb-1">In-House SaaS Products</h3>
              <p className="text-xs text-slate-400">Production-ready solutions for gyms, salons, and retail businesses.</p>
            </div>

            <div className="glass-panel p-6 rounded-2xl border border-white/[0.08] relative overflow-hidden group hover:border-brand-cyan/50 transition-all">
              <div className="flex items-center justify-between mb-4">
                <span className="font-heading font-extrabold text-4xl text-brand-cyan">2</span>
                <div className="p-2.5 rounded-xl bg-cyan-500/20 text-cyan-400">
                  <Code2 className="w-5 h-5" />
                </div>
              </div>
              <h3 className="font-heading font-bold text-sm text-white mb-1">Core Training Tracks</h3>
              <p className="text-xs text-slate-400">Comprehensive MERN Stack & Python curricula from basics to production.</p>
            </div>

            <div className="glass-panel p-6 rounded-2xl border border-white/[0.08] relative overflow-hidden group hover:border-brand-accent/50 transition-all">
              <div className="flex items-center justify-between mb-4">
                <span className="font-heading font-extrabold text-4xl text-brand-accent">100%</span>
                <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400">
                  <Laptop className="w-5 h-5" />
                </div>
              </div>
              <h3 className="font-heading font-bold text-sm text-white mb-1">Hands-On Training</h3>
              <p className="text-xs text-slate-400">Live project building, code reviews, and industry-standard workflows.</p>
            </div>

            <div className="glass-panel p-6 rounded-2xl border border-white/[0.08] relative overflow-hidden group hover:border-amber-500/50 transition-all">
              <div className="flex items-center justify-between mb-4">
                <span className="font-heading font-extrabold text-4xl text-brand-highlight">24/7</span>
                <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400">
                  <ShieldCheck className="w-5 h-5" />
                </div>
              </div>
              <h3 className="font-heading font-bold text-sm text-white mb-1">Dedicated Support</h3>
              <p className="text-xs text-slate-400">Direct senior engineering support and enterprise SLA guarantees.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 
        SECTION 4: CORE VALUE PROPOSITIONS / BENEFITS
      */}
      <section className="py-24 bg-[#0A0E27] relative border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="px-3 py-1 rounded-lg bg-brand-cyan/10 border border-brand-cyan/30 text-xs font-semibold text-brand-cyan uppercase tracking-wider">
              Core Capabilities
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white mt-3">
              Why Businesses & Aspirants Partner with ThinkinIT
            </h2>
            <p className="text-slate-300 text-sm mt-2">
              End-to-end technological execution combining custom digital product development with technical education.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="glass-panel p-6 rounded-2xl border border-white/[0.08] hover:border-brand-primary/50 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-brand-primary/20 text-brand-primary flex items-center justify-center mb-4 group-hover:bg-brand-primary group-hover:text-white transition-colors">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-white mb-2">Custom Software Development</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Bespoke web applications, high-performance API backends, and cloud microservices tailored to your exact business workflow.
              </p>
            </div>

            <div className="glass-panel p-6 rounded-2xl border border-white/[0.08] hover:border-brand-cyan/50 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center mb-4 group-hover:bg-cyan-500 group-hover:text-black transition-colors">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-white mb-2">Business Automation Tools</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Automated customer queue routing, WhatsApp notification triggers, inventory alerts, and instant GST invoice generation.
              </p>
            </div>

            <div className="glass-panel p-6 rounded-2xl border border-white/[0.08] hover:border-brand-accent/50 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4 group-hover:bg-emerald-500 group-hover:text-black transition-colors">
                <Code2 className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-white mb-2">Hands-On Coding Training</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Practical, project-based coaching in MERN Stack and Python. Small batches, live deployment labs, and direct code mentoring.
              </p>
            </div>

            <div className="glass-panel p-6 rounded-2xl border border-white/[0.08] hover:border-amber-500/50 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center mb-4 group-hover:bg-amber-500 group-hover:text-black transition-colors">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-white mb-2">Ongoing Support & Consulting</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Long-term infrastructure maintenance, software upgrades, bug fixes, and strategic digital transformation roadmaps.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 
        SECTION 5: 3 IN-HOUSE PRODUCTS SPOTLIGHT
      */}
      <section className="py-24 bg-[#060919] relative border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="px-3 py-1 rounded-lg bg-brand-primary/15 border border-brand-primary/30 text-xs font-semibold text-brand-cyan uppercase tracking-wider">
              Featured In-House Products
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-5xl text-white mt-3">
              Intelligent Software for Local Enterprises
            </h2>
            <p className="text-slate-300 text-sm mt-2">
              Three purpose-built SaaS software solutions engineered to eliminate manual administrative bottlenecks.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Product Card 1: Gym Management */}
            <div id="gym" className="glass-panel glass-panel-hover rounded-3xl p-8 border border-white/[0.08] flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3.5 rounded-2xl bg-purple-500/20 text-purple-400 border border-purple-500/30 group-hover:bg-purple-500 group-hover:text-white transition-colors">
                    <Dumbbell className="w-7 h-7" />
                  </div>
                  <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-[#03050D] text-purple-300 border border-purple-500/30">
                    Fitness & Gyms
                  </span>
                </div>

                <h3 className="font-heading font-bold text-xl text-white group-hover:text-brand-cyan transition-colors mb-2">
                  Gym Management Software
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-6">
                  Complete operating system for modern gyms and fitness centers. Automates member admissions, biometric entry, membership renewals, trainer slots, and locker allotments.
                </p>

                <div className="space-y-2.5 mb-8">
                  <div className="flex items-center gap-2 text-xs text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-purple-400 flex-shrink-0" />
                    <span>Biometric & RFID Attendance Integration</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-purple-400 flex-shrink-0" />
                    <span>Automated WhatsApp Fee Expiry Reminders</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-purple-400 flex-shrink-0" />
                    <span>Trainer Assignment & Workout Schedule Logs</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-purple-400 flex-shrink-0" />
                    <span>Daily Financial & Revenue Summary Dashboards</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between">
                <Link
                  to="/products#gym"
                  className="text-xs font-bold text-white group-hover:text-brand-cyan flex items-center gap-1.5 transition-colors"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <button
                  onClick={() => onOpenDemo('Gym Management Software')}
                  className="px-3.5 py-1.5 bg-purple-500/20 hover:bg-purple-500 text-purple-300 hover:text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  Book Demo
                </button>
              </div>
            </div>

            {/* Product Card 2: Salon Queue Software */}
            <div id="salon" className="glass-panel glass-panel-hover rounded-3xl p-8 border border-white/[0.08] flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3.5 rounded-2xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 group-hover:bg-cyan-500 group-hover:text-black transition-colors">
                    <Scissors className="w-7 h-7" />
                  </div>
                  <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-[#03050D] text-cyan-300 border border-cyan-500/30">
                    Salons & Spas
                  </span>
                </div>

                <h3 className="font-heading font-bold text-xl text-white group-hover:text-brand-cyan transition-colors mb-2">
                  Salon Queue Management
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-6">
                  Intelligent token and walk-in queue management software for barber shops, beauty salons, and spas. Eliminates waiting room overcrowding with real-time digital tracking.
                </p>

                <div className="space-y-2.5 mb-8">
                  <div className="flex items-center gap-2 text-xs text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                    <span>Live QR Code Token Generation for Walk-Ins</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                    <span>Real-time WhatsApp Queue Position Notifications</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                    <span>Stylist & Chair Allocation Matrix</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                    <span>Staff Commission & Service Sales Calculator</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between">
                <Link
                  to="/products#salon"
                  className="text-xs font-bold text-white group-hover:text-brand-cyan flex items-center gap-1.5 transition-colors"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <button
                  onClick={() => onOpenDemo('Salon Queue Management Software')}
                  className="px-3.5 py-1.5 bg-cyan-500/20 hover:bg-cyan-500 text-cyan-300 hover:text-black text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  Book Demo
                </button>
              </div>
            </div>

            {/* Product Card 3: Retail Accounting */}
            <div id="accounting" className="glass-panel glass-panel-hover rounded-3xl p-8 border border-white/[0.08] flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3.5 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 group-hover:bg-emerald-500 group-hover:text-black transition-colors">
                    <Calculator className="w-7 h-7" />
                  </div>
                  <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-[#03050D] text-emerald-300 border border-emerald-500/30">
                    Retail & Stores
                  </span>
                </div>

                <h3 className="font-heading font-bold text-xl text-white group-hover:text-brand-cyan transition-colors mb-2">
                  Accounting Solution for Small Retail
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-6">
                  Simplified financial management, GST invoicing, and barcode inventory software built specifically for local retail shops, supermarkets, and trading outlets.
                </p>

                <div className="space-y-2.5 mb-8">
                  <div className="flex items-center gap-2 text-xs text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>Quick Barcode Billing & Thermal Printer Support</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>Live Stock Count & Automatic Reorder Triggers</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>Customer Credit (Khata) & Vendor Ledger</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>One-Click GST Filing Reports (GSTR-1, GSTR-3B)</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between">
                <Link
                  to="/products#accounting"
                  className="text-xs font-bold text-white group-hover:text-brand-cyan flex items-center gap-1.5 transition-colors"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <button
                  onClick={() => onOpenDemo('Retail Accounting Solution')}
                  className="px-3.5 py-1.5 bg-emerald-500/20 hover:bg-emerald-500 text-emerald-300 hover:text-black text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  Book Demo
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 
        SECTION 6: TECHNOLOGIES WE WORK WITH
      */}
      <section className="py-24 bg-[#0A0E27] relative border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold text-brand-cyan uppercase tracking-widest">
            Technology Foundation
          </span>
          <h2 className="font-heading font-bold text-2xl sm:text-4xl text-white mt-2 mb-8">
            Technologies We Build With & Teach
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-3.5 max-w-5xl mx-auto">
            {[
              { name: 'React.js', role: 'Frontend SPAs', color: 'border-cyan-500/30 text-cyan-400' },
              { name: 'Node.js & Express', role: 'Backend APIs', color: 'border-emerald-500/30 text-emerald-400' },
              { name: 'MongoDB', role: 'NoSQL Database', color: 'border-green-500/30 text-green-400' },
              { name: 'Python', role: 'Core & Data Handling', color: 'border-amber-500/30 text-amber-400' },
              { name: 'FastAPI / Django', role: 'Python Frameworks', color: 'border-teal-500/30 text-teal-400' },
              { name: 'TypeScript', role: 'Type-Safe Architecture', color: 'border-blue-500/30 text-blue-400' },
              { name: 'PostgreSQL', role: 'Relational DB', color: 'border-indigo-500/30 text-indigo-400' },
              { name: 'Tailwind CSS', role: 'Modern Responsive UI', color: 'border-sky-500/30 text-sky-400' },
              { name: 'Docker', role: 'Containerization', color: 'border-blue-400/30 text-blue-300' },
              { name: 'Cloud & Linux', role: 'Production Hosting', color: 'border-purple-500/30 text-purple-400' },
            ].map((t, idx) => (
              <div
                key={idx}
                className={`px-4 py-2.5 rounded-xl bg-[#0E1430] border ${t.color} text-xs font-semibold flex items-center gap-2 shadow-sm hover:scale-105 transition-transform`}
              >
                <span className="text-white">{t.name}</span>
                <span className="text-[10px] text-slate-400">({t.role})</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 
        SECTION 7: SERVICES & TRAINING CALLOUT
      */}
      <section className="py-24 bg-[#060919] relative border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="px-3 py-1 rounded-md bg-brand-primary/15 text-brand-cyan text-xs font-bold uppercase tracking-wider">
                Services & Engineering
              </span>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white leading-tight">
                Complete Engineering Services from Idea to Scaled Infrastructure
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Beyond our off-the-shelf SaaS products, ThinkinIT delivers end-to-end custom digital engineering for enterprises requiring bespoke architectures, third-party integrations, or hands-on team upskilling.
              </p>

              <div className="space-y-4 pt-2">
                <div className="p-4 rounded-xl bg-[#0E1430] border border-white/[0.08] flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-brand-primary/20 text-brand-primary">
                    <Laptop className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white">Web Application Development</h4>
                    <p className="text-xs text-slate-400 mt-0.5">High-speed React, Next.js, and Node.js web portals built for scalability.</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#0E1430] border border-white/[0.08] flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-cyan-500/20 text-cyan-400">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white">Mobile Application Development</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Responsive mobile solutions and progressive web apps for client-facing operations.</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#0E1430] border border-white/[0.08] flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white">Business Software Consulting</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Architecture auditing, automation planning, and enterprise software roadmaps.</p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 text-xs font-bold text-brand-cyan hover:underline"
                >
                  <span>Explore full service capabilities</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Education Highlight Card */}
            <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-white/[0.08] relative overflow-hidden bg-gradient-to-br from-[#0E1430] to-[#080D26]">
              <div className="w-12 h-12 rounded-2xl bg-brand-accent/20 text-brand-accent flex items-center justify-center mb-6">
                <BookOpen className="w-6 h-6" />
              </div>

              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-accent block mb-2">
                ThinkinIT Academy
              </span>
              <h3 className="font-heading font-bold text-2xl sm:text-3xl text-white mb-4">
                Launch Your Career in Full-Stack Engineering
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                Learn directly from senior software engineers who build production SaaS software every day. Our short-term and full-stack development tracks offer hands-on project experience, code reviews, and production deployment mentorship.
              </p>

              <div className="p-4 rounded-2xl bg-[#03050D] border border-white/[0.08] space-y-2 mb-6">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-white font-semibold">MERN Stack Fullstack Track</span>
                  <span className="text-brand-cyan font-mono">Hands-on Labs</span>
                </div>
                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="text-white font-semibold">Python Backend & Automation Track</span>
                  <span className="text-brand-accent font-mono">Production Ready</span>
                </div>
              </div>

              <Link
                to="/training"
                className="w-full py-3.5 bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-cyan text-white text-xs font-bold rounded-xl shadow-glow-primary hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <span>View Training Details & Syllabus</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 
        SECTION 8: TRAINING TRACKS & COURSE PLANS
      */}
      <section className="py-24 bg-[#0A0E27] relative border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="px-3 py-1 rounded-lg bg-brand-primary/20 text-brand-cyan border border-brand-primary/30 text-xs font-semibold uppercase tracking-wider">
              Career-Oriented Education
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-5xl text-white mt-3">
              Software Development Course Tracks
            </h2>
            <p className="text-slate-300 text-sm mt-2">
              Structured coding tracks designed for beginners to intermediate developers seeking real-world software engineering skills.
            </p>

            {/* Track View Toggle */}
            <div className="inline-flex items-center p-1 bg-[#0E1430] border border-white/[0.08] rounded-xl mt-6">
              <button
                onClick={() => setPricingCycle('full')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  pricingCycle === 'full'
                    ? 'bg-brand-primary text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Full Track (Basics to Expert)
              </button>
              <button
                onClick={() => setPricingCycle('monthly')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  pricingCycle === 'monthly'
                    ? 'bg-brand-primary text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Short-Term Modular Track
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Track 1: MERN Stack */}
            <div className="glass-panel rounded-3xl p-8 border border-white/[0.08] flex flex-col justify-between group hover:border-brand-primary/50 transition-all">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-brand-primary/20 text-brand-cyan">
                    Fullstack Web
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">100% Practical</span>
                </div>

                <h3 className="font-heading font-bold text-xl text-white mb-2">MERN Stack Development</h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-6">
                  Master end-to-end JavaScript/TypeScript engineering. Build real SaaS projects using React, Node.js, Express, and MongoDB.
                </p>

                <div className="p-4 rounded-xl bg-[#03050D] border border-white/[0.06] mb-6">
                  <span className="text-[11px] text-slate-400 block">Core Technologies Covered</span>
                  <span className="text-sm font-bold text-white">React • Node.js • Express • MongoDB</span>
                </div>

                <div className="space-y-2.5 mb-8 text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-brand-accent flex-shrink-0" />
                    <span>Modern JavaScript (ES6+) & TypeScript Basics</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-brand-accent flex-shrink-0" />
                    <span>React Components, Hooks, State & Routing</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-brand-accent flex-shrink-0" />
                    <span>RESTful API Architecture & Authentication (JWT)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-brand-accent flex-shrink-0" />
                    <span>Live Capstone: Build a Real SaaS Web Application</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-brand-accent flex-shrink-0" />
                    <span>Git, GitHub & Cloud Deployment Mentorship</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.08]">
                <Link
                  to="/training#mern"
                  className="w-full py-3 bg-gradient-to-r from-brand-primary to-brand-secondary text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 shadow-glow-primary hover:opacity-95 transition-opacity"
                >
                  <span>Enroll in MERN Track</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Track 2: Python Development */}
            <div className="glass-panel rounded-3xl p-8 border border-brand-cyan/40 shadow-glow-cyan flex flex-col justify-between relative group">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-gradient-to-r from-brand-primary to-brand-cyan text-white text-[10px] font-extrabold uppercase tracking-wider">
                Most In-Demand Track
              </div>

              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300">
                    Backend & Automation
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">Basics to Expert</span>
                </div>

                <h3 className="font-heading font-bold text-xl text-white mb-2">Python Development Track</h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-6">
                  Learn Python from fundamentals to scalable backend web services, data manipulation, automated scripting, and API design.
                </p>

                <div className="p-4 rounded-xl bg-[#03050D] border border-white/[0.06] mb-6">
                  <span className="text-[11px] text-slate-400 block">Core Technologies Covered</span>
                  <span className="text-sm font-bold text-white">Python 3 • FastAPI • Django • PostgreSQL</span>
                </div>

                <div className="space-y-2.5 mb-8 text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-brand-cyan flex-shrink-0" />
                    <span>Python Core, OOP, Data Structures & Algorithms</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-brand-cyan flex-shrink-0" />
                    <span>Backend Web APIs with FastAPI & Django</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-brand-cyan flex-shrink-0" />
                    <span>Relational Database Management with PostgreSQL</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-brand-cyan flex-shrink-0" />
                    <span>Web Scraping, Automation Scripts & Task Runners</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-brand-cyan flex-shrink-0" />
                    <span>Code Reviews & Portfolio Project Guidance</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.08]">
                <Link
                  to="/training#python"
                  className="w-full py-3 bg-gradient-to-r from-brand-cyan to-brand-primary text-black font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-lg hover:opacity-95 transition-opacity"
                >
                  <span>Enroll in Python Track</span>
                  <ArrowRight className="w-4 h-4 text-black" />
                </Link>
              </div>
            </div>

            {/* Track 3: B2B Enterprise / Custom Software Request */}
            <div className="glass-panel rounded-3xl p-8 border border-white/[0.08] flex flex-col justify-between group hover:border-brand-accent/50 transition-all">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400">
                    B2B Solutions
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">Custom Scope</span>
                </div>

                <h3 className="font-heading font-bold text-xl text-white mb-2">Corporate & Custom SaaS</h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-6">
                  Need a tailored software deployment for your business chain or custom corporate training for your engineering staff?
                </p>

                <div className="p-4 rounded-xl bg-[#03050D] border border-white/[0.06] mb-6">
                  <span className="text-[11px] text-slate-400 block">Deliverables</span>
                  <span className="text-sm font-bold text-white">Full Custom Scope & SLA Support</span>
                </div>

                <div className="space-y-2.5 mb-8 text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-brand-accent flex-shrink-0" />
                    <span>Dedicated Technical Project Manager</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-brand-accent flex-shrink-0" />
                    <span>Custom Feature Design & Integration</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-brand-accent flex-shrink-0" />
                    <span>On-Premise or Cloud Managed Deployment</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-brand-accent flex-shrink-0" />
                    <span>24/7 Enterprise Maintenance & Bug SLA</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.08]">
                <button
                  onClick={() => onOpenDemo('Custom B2B Software Request')}
                  className="w-full py-3 bg-[#0E1430] hover:bg-[#151D42] border border-white/[0.1] text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 hover:border-brand-primary transition-all cursor-pointer"
                >
                  <span>Request a Custom Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 
        SECTION 9: WHY CHOOSE THINKINIT
      */}
      <section className="py-24 bg-[#060919] relative border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold text-brand-cyan uppercase tracking-wider">
              The ThinkinIT Standard
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white mt-2">
              Why Businesses & Students Choose ThinkinIT Technologies
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-panel p-8 rounded-3xl border border-white/[0.08] space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-primary/20 text-brand-primary flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-white">Zero Bloat, High Performance</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                We write clean, efficient, maintainable software. No sluggish legacy templates or unnecessary third-party lock-ins. Every feature is tuned for sub-second execution.
              </p>
            </div>

            <div className="glass-panel p-8 rounded-3xl border border-white/[0.08] space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-cyan/20 text-brand-cyan flex items-center justify-center">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-white">Direct Engineer Access</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                You work directly with senior software architects and builders, ensuring immediate technical clarity, rapid iterations, and genuine mentorship for coding students.
              </p>
            </div>

            <div className="glass-panel p-8 rounded-3xl border border-white/[0.08] space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-accent/20 text-brand-accent flex items-center justify-center">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-white">Transparent & Grounded</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                We take pride in truthful software scoping, transparent delivery timelines, and genuine career outcomes without exaggerated marketing jargon.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 
        SECTION 10: CALL TO ACTION BANNER
      */}
      <section className="py-24 bg-gradient-to-b from-[#0A0E27] via-[#0E1430] to-[#060919] relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-brand-primary via-brand-secondary to-brand-cyan p-0.5 mx-auto mb-6">
            <div className="w-full h-full bg-[#060919] rounded-[14px] flex items-center justify-center text-brand-cyan">
              <Sparkles className="w-8 h-8 animate-pulse" />
            </div>
          </div>

          <h2 className="font-heading font-bold text-3xl sm:text-5xl text-white mb-6">
            Ready to Automate Your Operations or Master Full-Stack Engineering?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto mb-10 leading-relaxed">
            Partner with ThinkinIT Technologies. Connect with our engineering team for live SaaS software demonstrations or apply for upcoming coding course batches.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onOpenDemo('General Inquiry')}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-cyan text-white font-bold rounded-xl shadow-glow-primary hover:scale-[1.03] active:scale-95 transition-all flex items-center justify-center gap-2 text-xs sm:text-sm cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-brand-highlight" />
              <span>Talk to Our Engineering Team</span>
            </button>

            <Link
              to="/contact"
              className="w-full sm:w-auto px-8 py-4 bg-[#0E1430] hover:bg-[#151D42] border border-white/[0.1] text-white font-bold rounded-xl hover:border-brand-primary transition-all flex items-center justify-center gap-2 text-xs sm:text-sm"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
