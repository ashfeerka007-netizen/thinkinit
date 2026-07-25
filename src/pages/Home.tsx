import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { TechNodeCanvas } from '../components/TechNodeCanvas';
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Store, 
  Layers, 
  Smartphone, 
  Cpu, 
  Code2, 
  ShieldCheck, 
  Zap, 
  TrendingUp, 
  Globe2, 
  Clock, 
  Scissors, 
  Shirt, 
  Dumbbell, 
  Stethoscope, 
  GraduationCap, 
  KeyRound, 
  Building2, 
  HardHat, 
  ShoppingBag, 
  Briefcase, 
  Database, 
  Cloud, 
  GitBranch, 
  ChevronRight, 
  Star,
  Lock,
  BarChart3,
  CreditCard,
  CalendarDays,
  Users,
  Terminal,
  Activity
} from 'lucide-react';

interface HomeProps {
  onOpenDemo: () => void;
}

export const Home: React.FC<HomeProps> = ({ onOpenDemo }) => {
  const [activeTab, setActiveTab] = useState<'architecture' | 'ai' | 'security'>('architecture');
  const [selectedRoadmapYear, setSelectedRoadmapYear] = useState('2026');

  const products = [
    {
      id: 'marketplace',
      title: 'Hyperlocal Marketplace Platform',
      tagline: 'Connect local merchants & consumers',
      desc: 'Multi-vendor platform with automated order routing, real-time dispatch, geo-location mapping, and localized digital payment gateways.',
      icon: Store,
      color: 'from-brand-primary to-brand-secondary',
      accentColor: '#6D5DF6',
      badge: 'Core Platform',
      link: '/products#marketplace'
    },
    {
      id: 'whitelabel',
      title: 'White Label Business Apps',
      tagline: 'Your brand, native speed',
      desc: 'Turnkey iOS, Android, and Web applications customized under your company logo and domain with instant multi-tenant administration.',
      icon: Smartphone,
      color: 'from-brand-accent to-emerald-600',
      accentColor: '#00C896',
      badge: 'Turnkey SaaS',
      link: '/products#whitelabel'
    },
    {
      id: 'management',
      title: 'Business ERP & CRM',
      tagline: 'Complete operating system',
      desc: 'All-in-one inventory management, automated appointment scheduling, staff commissions, customer loyalty CRM, and real-time financial reporting.',
      icon: Layers,
      color: 'from-brand-secondary to-blue-600',
      accentColor: '#2C3EFD',
      badge: 'Enterprise',
      link: '/products#erp'
    },
    {
      id: 'custom',
      title: 'Custom Software Development',
      tagline: 'Tailored digital solutions',
      desc: 'Bespoke web applications, high-performance API architectures, cloud migrations, and microservice integrations built by senior engineers.',
      icon: Code2,
      color: 'from-purple-500 to-indigo-600',
      accentColor: '#A855F7',
      badge: 'Services',
      link: '/services'
    },
    {
      id: 'ai-platform',
      title: 'Future AI Business Platform',
      tagline: 'Intelligent automation assistant',
      desc: 'AI-driven demand forecasting, automated customer support bots, sentiment analytics, and dynamic pricing models tailored for small businesses.',
      icon: Cpu,
      color: 'from-brand-highlight to-amber-500',
      accentColor: '#FFD84D',
      badge: 'AI R&D',
      link: '/products#ai-assistant'
    },
  ];

  const features = [
    { title: 'Modular Architecture', desc: 'Plug-and-play microservices ready for hyper-scaling.', icon: Layers },
    { title: 'Hybrid Mobile Apps', desc: 'Single codebase for silky-smooth iOS & Android performance.', icon: Smartphone },
    { title: 'AI Ready Engine', desc: 'Pre-integrated LLM vectors & predictive customer intelligence.', icon: Cpu },
    { title: 'Secure Cloud Stack', desc: 'Bank-grade SOC2 encryption with automatic multi-region failover.', icon: Lock },
    { title: 'Multi Business Support', desc: 'Single master dashboard managing multiple business locations.', icon: Store },
    { title: 'Real-time Analytics', desc: 'Live revenue streams, customer retention rates & stock alerts.', icon: BarChart3 },
    { title: 'Smart Booking Engine', desc: 'Automated appointment slots with SMS/WhatsApp reminders.', icon: CalendarDays },
    { title: 'Universal Payments', desc: 'Stripe, Razorpay, Apple Pay & localized wallet integrations.', icon: CreditCard },
    { title: 'White Label Ready', desc: 'Custom domain mapping, branded themes, and white-labeled emails.', icon: CheckCircle2 },
    { title: 'Omnichannel CRM', desc: '360° customer history, automated rewards & churn prevention.', icon: Users },
  ];

  const whyChooseUs = [
    { title: 'Fast Development', desc: 'Launch complete white-label marketplace portals in under 14 days.', icon: Zap, color: 'text-amber-400' },
    { title: 'Scalable Architecture', desc: 'Built to handle 100,000+ concurrent requests with zero bottleneck.', icon: TrendingUp, color: 'text-brand-accent' },
    { title: 'Modern Tech Stack', desc: 'Powered by Flutter, React, Node.js, PostgreSQL & Docker.', icon: Terminal, color: 'text-brand-primary' },
    { title: 'Exceptional UI/UX', desc: 'World-class visual design inspired by Stripe, Notion & Linear.', icon: Sparkles, color: 'text-brand-highlight' },
    { title: 'Bank-Level Security', desc: 'End-to-end TLS encryption, JWT OAuth2.0 & rate-limiting protection.', icon: ShieldCheck, color: 'text-emerald-400' },
    { title: 'Long-term Support', desc: '24/7 proactive infrastructure monitoring & regular software updates.', icon: Clock, color: 'text-sky-400' },
  ];

  const industries = [
    { name: 'Barber Shops', icon: Scissors, count: 'Booking & Queue POS' },
    { name: 'Laundry', icon: Shirt, count: 'Pickup & Delivery Workflow' },
    { name: 'Gyms & Fitness', icon: Dumbbell, count: 'Member Portal & Passes' },
    { name: 'Healthcare', icon: Stethoscope, count: 'Patient Tele-Consult' },
    { name: 'Education', icon: GraduationCap, count: 'Tutor & Course Engine' },
    { name: 'Rental', icon: KeyRound, count: 'Equipment & Fleet Asset' },
    { name: 'Hospitality', icon: Building2, count: 'Stay & Service Concierge' },
    { name: 'Construction', icon: HardHat, count: 'Contractor Dispatch' },
    { name: 'Retail', icon: ShoppingBag, count: 'Omnichannel Commerce' },
    { name: 'Services', icon: Briefcase, count: 'Professional Invoice ERP' },
  ];

  const techStack = [
    { name: 'Flutter', category: 'Mobile & Desktop', color: 'border-sky-500/40 text-sky-400' },
    { name: 'React', category: 'Frontend Web', color: 'border-cyan-500/40 text-cyan-400' },
    { name: 'Node.js', category: 'Backend Microservices', color: 'border-emerald-500/40 text-emerald-400' },
    { name: 'PostgreSQL', category: 'Relational DB', color: 'border-blue-500/40 text-blue-400' },
    { name: 'Firebase', category: 'Real-time Sync', color: 'border-amber-500/40 text-amber-400' },
    { name: 'Docker', category: 'Containerization', color: 'border-sky-400/40 text-sky-300' },
    { name: 'AWS', category: 'Cloud Infrastructure', color: 'border-orange-500/40 text-orange-400' },
    { name: 'GitHub', category: 'CI/CD Pipelines', color: 'border-slate-400/40 text-slate-200' },
    { name: 'REST APIs', category: 'Integrations', color: 'border-purple-500/40 text-purple-400' },
    { name: 'AI Integration', category: 'LLMs & Machine Learning', color: 'border-brand-primary/40 text-brand-primary' },
  ];

  const roadmap = [
    {
      year: '2026',
      title: 'Hyperlocal Marketplace Platform',
      details: 'Launch of multi-vendor local commerce ecosystem with automated logistics and white-label business mobile apps.',
      status: 'Active Deployment',
      accent: 'bg-brand-primary text-white'
    },
    {
      year: '2027',
      title: 'AI Business Assistant',
      details: 'Integration of autonomous AI inventory predictors, customer support agents, and voice-assisted booking assistants.',
      status: 'In Development',
      accent: 'bg-brand-accent text-brand-dark'
    },
    {
      year: '2028',
      title: 'Universal Platform APIs',
      details: 'Release of open developer APIs, webhook marketplace, and third-party accounting/POS software connectors.',
      status: 'Planned',
      accent: 'bg-brand-secondary text-white'
    },
    {
      year: '2029',
      title: 'International Expansion',
      details: 'Multi-currency settlement, multi-language localization, and regional cloud node rollouts across Southeast Asia & Europe.',
      status: 'Planned',
      accent: 'bg-purple-500 text-white'
    },
    {
      year: '2030',
      title: 'Smart Commerce Ecosystem',
      details: 'Fully autonomous hyper-connected ecosystem connecting local supply chains with predictive AI commerce infrastructure.',
      status: 'Vision',
      accent: 'bg-brand-highlight text-brand-dark'
    },
  ];

  const testimonials = [
    {
      quote: "ThinkinIT delivered a custom hyperlocal booking platform that scaled our barber chain from 2 to 14 locations in 6 months with zero server downtime.",
      author: "Marcus Vance",
      role: "Founder & CEO, Apex Grooming Co.",
      metrics: "+340% Booking Growth"
    },
    {
      quote: "The white-label mobile app quality and real-time dispatch dashboard completely outclassed off-the-shelf software. Highly professional engineering team.",
      author: "Elena Rostova",
      role: "Operations Director, Express Cleaners",
      metrics: "99.8% On-Time Delivery"
    },
    {
      quote: "ThinkinIT’s architecture allows us to run multi-city rental fleets effortlessly. The team built custom Stripe payouts and automated billing in 3 weeks.",
      author: "David Chen",
      role: "CTO, FleetFlex Global",
      metrics: "$2.4M Annual GMV"
    },
  ];

  return (
    <div className="relative overflow-hidden pt-20">
      {/* SECTION 1: HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-12 pb-20 overflow-hidden">
        {/* Background Interactive Tech Canvas */}
        <TechNodeCanvas />

        {/* Ambient Gradient Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-primary/15 rounded-full blur-[140px] pointer-events-none"></div>
        <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-brand-accent/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          {/* Badge Tag */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-card/90 border border-brand-primary/40 shadow-glow-primary mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <span className="flex h-2 w-2 rounded-full bg-brand-accent animate-ping"></span>
            <span className="text-xs font-semibold text-slate-200">Next-Gen SaaS & Hyperlocal Platforms</span>
            <span className="text-xs text-brand-accent font-mono font-semibold">| Live v2.0</span>
          </div>

          {/* Large Headline */}
          <h1 className="font-heading font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white max-w-5xl mx-auto leading-[1.1] mb-6">
            Building the Digital Future of <span className="gradient-text">Local Businesses</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed mb-10">
            AI-powered software platforms that help local businesses connect, grow, and scale through intelligent digital solutions, hyperlocal marketplaces, and white-label SaaS.
          </p>

          {/* Dual Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto mb-16">
            <Link
              to="/products"
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent text-white font-bold rounded-2xl shadow-glow-primary hover:scale-[1.03] active:scale-95 transition-all flex items-center justify-center gap-2 group"
            >
              <span>Explore Our Platform</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>

            <button
              onClick={onOpenDemo}
              className="w-full sm:w-auto px-8 py-4 bg-brand-card/80 hover:bg-brand-card border border-brand-border text-white font-bold rounded-2xl hover:border-brand-primary/50 transition-all flex items-center justify-center gap-2 shadow-lg"
            >
              <Sparkles className="w-5 h-5 text-brand-highlight" />
              <span>Book a Demo</span>
            </button>
          </div>

          {/* Statistics Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-6 border-t border-brand-border/60">
            <div className="p-4 rounded-2xl bg-brand-card/40 border border-brand-border/40 backdrop-blur-md">
              <h3 className="font-heading font-bold text-2xl sm:text-3xl text-brand-primary">10+</h3>
              <p className="text-xs text-slate-400 mt-1">Vertical Industries</p>
            </div>

            <div className="p-4 rounded-2xl bg-brand-card/40 border border-brand-border/40 backdrop-blur-md">
              <h3 className="font-heading font-bold text-2xl sm:text-3xl text-brand-accent">99.95%</h3>
              <p className="text-xs text-slate-400 mt-1">Infrastructure Uptime</p>
            </div>

            <div className="p-4 rounded-2xl bg-brand-card/40 border border-brand-border/40 backdrop-blur-md">
              <h3 className="font-heading font-bold text-2xl sm:text-3xl text-brand-highlight">&lt; 25ms</h3>
              <p className="text-xs text-slate-400 mt-1">API Response Time</p>
            </div>

            <div className="p-4 rounded-2xl bg-brand-card/40 border border-brand-border/40 backdrop-blur-md">
              <h3 className="font-heading font-bold text-2xl sm:text-3xl text-emerald-400">14 Days</h3>
              <p className="text-xs text-slate-400 mt-1">Average Launch Speed</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: COMPANY OVERVIEW */}
      <section className="py-24 bg-brand-dark relative border-t border-brand-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-brand-primary/10 border border-brand-primary/30 text-xs font-semibold text-brand-primary">
                About ThinkinIT Technologies
              </div>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white leading-tight">
                Empowering Local Commerce with Enterprise-Grade Software Infrastructure
              </h2>
              <p className="text-slate-300 text-base leading-relaxed">
                ThinkinIT Technologies is a modern technology startup dedicated to bridging the gap between local service businesses and cutting-edge digital platforms. We build multi-tenant SaaS products, AI-driven business tools, and hyperlocal marketplaces that level the playing field.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-brand-card border border-brand-border flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-brand-primary/20 text-brand-primary">
                    <Store className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white">Hyperlocal Ecosystems</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Connecting merchants with nearby consumers seamlessly.</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-brand-card border border-brand-border flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-brand-accent/20 text-brand-accent">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white">AI-Driven Automation</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Intelligent booking, dispatch, and demand prediction.</p>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <Link to="/about" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-primary hover:text-brand-accent transition-colors">
                  Learn more about our company mission & vision <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Interactive Feature Architecture Showcase Card */}
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-brand-border relative">
              <div className="flex items-center justify-between border-b border-brand-border pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-brand-accent" />
                  <span className="font-heading font-bold text-sm text-white">System Architecture Overview</span>
                </div>
                <div className="flex gap-1.5">
                  <button 
                    onClick={() => setActiveTab('architecture')}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${activeTab === 'architecture' ? 'bg-brand-primary text-white' : 'text-slate-400 hover:text-white'}`}
                  >
                    Core Stack
                  </button>
                  <button 
                    onClick={() => setActiveTab('ai')}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${activeTab === 'ai' ? 'bg-brand-primary text-white' : 'text-slate-400 hover:text-white'}`}
                  >
                    AI Engine
                  </button>
                  <button 
                    onClick={() => setActiveTab('security')}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${activeTab === 'security' ? 'bg-brand-primary text-white' : 'text-slate-400 hover:text-white'}`}
                  >
                    Security
                  </button>
                </div>
              </div>

              {activeTab === 'architecture' && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <div className="p-4 rounded-2xl bg-brand-dark/90 border border-brand-border space-y-2">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-white">White Label App Client Layer</span>
                      <span className="text-brand-accent">Flutter + React SPA</span>
                    </div>
                    <div className="w-full bg-brand-border h-2 rounded-full overflow-hidden">
                      <div className="bg-brand-accent h-full w-[95%]"></div>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-brand-dark/90 border border-brand-border space-y-2">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-white">API Gateway & Microservices</span>
                      <span className="text-brand-primary">Node.js Express + REST</span>
                    </div>
                    <div className="w-full bg-brand-border h-2 rounded-full overflow-hidden">
                      <div className="bg-brand-primary h-full w-[90%]"></div>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-brand-dark/90 border border-brand-border space-y-2">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-white">Data Layer & Real-time Sync</span>
                      <span className="text-brand-highlight">PostgreSQL + Firebase</span>
                    </div>
                    <div className="w-full bg-brand-border h-2 rounded-full overflow-hidden">
                      <div className="bg-brand-highlight h-full w-[98%]"></div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'ai' && (
                <div className="space-y-3 animate-in fade-in duration-300 text-xs">
                  <div className="p-3 bg-brand-dark/90 rounded-xl border border-brand-border flex items-center justify-between">
                    <span className="text-slate-300">Predictive Dispatch Engine</span>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono font-bold">Active</span>
                  </div>
                  <div className="p-3 bg-brand-dark/90 rounded-xl border border-brand-border flex items-center justify-between">
                    <span className="text-slate-300">LLM Customer Assistant</span>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono font-bold">v2.4 Ready</span>
                  </div>
                  <div className="p-3 bg-brand-dark/90 rounded-xl border border-brand-border flex items-center justify-between">
                    <span className="text-slate-300">Dynamic Pricing Vector</span>
                    <span className="px-2 py-0.5 rounded bg-brand-primary/20 text-brand-primary font-mono font-bold">Real-time</span>
                  </div>
                </div>
              )}

              {activeTab === 'security' && (
                <div className="space-y-3 animate-in fade-in duration-300 text-xs">
                  <div className="p-3 bg-brand-dark/90 rounded-xl border border-brand-border flex items-center justify-between">
                    <span className="text-slate-300">JWT OAuth 2.0 Auth</span>
                    <span className="text-brand-accent font-semibold">Verified</span>
                  </div>
                  <div className="p-3 bg-brand-dark/90 rounded-xl border border-brand-border flex items-center justify-between">
                    <span className="text-slate-300">TLS 1.3 End-to-End Encryption</span>
                    <span className="text-brand-accent font-semibold">Enforced</span>
                  </div>
                  <div className="p-3 bg-brand-dark/90 rounded-xl border border-brand-border flex items-center justify-between">
                    <span className="text-slate-300">PostgreSQL Multi-Tenant Isolation</span>
                    <span className="text-brand-accent font-semibold">Secure</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: PRODUCTS SHOWCASE */}
      <section className="py-24 bg-brand-card/40 border-t border-brand-border relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="px-3 py-1 rounded-lg bg-brand-accent/10 border border-brand-accent/30 text-xs font-semibold text-brand-accent uppercase tracking-wider">
              Core Products & SaaS Infrastructure
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-5xl text-white mt-3 mb-4">
              Designed for Scale, Built for Business
            </h2>
            <p className="text-slate-300 text-base">
              Explore our core platform suite created specifically to help local service providers and enterprise franchises digitize operations.
            </p>
          </div>

          {/* Product Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((prod) => {
              const Icon = prod.icon;
              return (
                <div
                  key={prod.id}
                  className="glass-panel glass-panel-hover rounded-3xl p-8 flex flex-col justify-between relative group overflow-hidden"
                >
                  {/* Top Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className={`p-3.5 rounded-2xl bg-gradient-to-br ${prod.color} text-white shadow-lg`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-brand-dark/80 text-slate-300 border border-brand-border">
                      {prod.badge}
                    </span>
                  </div>

                  {/* Body Content */}
                  <div>
                    <h3 className="font-heading font-bold text-xl text-white group-hover:text-brand-primary transition-colors">
                      {prod.title}
                    </h3>
                    <p className="text-xs font-semibold text-brand-accent mt-1 mb-3">
                      {prod.tagline}
                    </p>
                    <p className="text-slate-400 text-xs leading-relaxed mb-6">
                      {prod.desc}
                    </p>
                  </div>

                  {/* Footer Link */}
                  <div className="pt-4 border-t border-brand-border/60 flex items-center justify-between">
                    <Link
                      to={prod.link}
                      className="text-xs font-bold text-white flex items-center gap-1.5 group-hover:text-brand-primary transition-colors"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>

                    <button
                      onClick={onOpenDemo}
                      className="text-[11px] font-semibold text-slate-400 hover:text-white"
                    >
                      Book Demo
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: PLATFORM FEATURES INTERACTIVE MATRIX */}
      <section className="py-24 bg-brand-dark border-t border-brand-border relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white">
              Platform Features & Technical Matrix
            </h2>
            <p className="text-slate-300 text-sm mt-2">
              Everything your business needs out of the box with zero custom plugin overhead.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {features.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-brand-card/60 border border-brand-border hover:border-brand-primary/50 transition-all hover:-translate-y-1 group"
                >
                  <div className="w-9 h-9 rounded-xl bg-brand-primary/10 text-brand-primary flex items-center justify-center mb-3 group-hover:bg-brand-primary group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-sm text-white mb-1">{feat.title}</h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed">{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5: WHY CHOOSE THINKINIT */}
      <section className="py-24 bg-brand-card/20 border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="px-3 py-1 rounded-lg bg-brand-primary/10 border border-brand-primary/30 text-xs font-semibold text-brand-primary">
              Engineering Excellence
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white mt-3">
              Why Forward-Thinking Businesses Choose ThinkinIT
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-brand-card border border-brand-border flex items-start gap-4 hover:border-brand-primary/40 transition-all"
                >
                  <div className={`p-3 rounded-xl bg-brand-dark border border-brand-border ${pillar.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-white mb-1">{pillar.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{pillar.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6: INDUSTRIES GRID */}
      <section className="py-24 bg-brand-dark border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <span className="text-xs font-bold text-brand-accent uppercase tracking-wider">Vertical Solutions</span>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white mt-2">
                Tailored for 10+ Vertical Industries
              </h2>
            </div>
            <Link
              to="/solutions"
              className="mt-4 md:mt-0 text-sm font-semibold text-brand-primary hover:text-white flex items-center gap-1.5"
            >
              Explore Industry Solutions <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {industries.map((ind, idx) => {
              const Icon = ind.icon;
              return (
                <Link
                  key={idx}
                  to={`/solutions?ind=${ind.name.toLowerCase().replace(/ /g, '')}`}
                  className="p-5 rounded-2xl bg-brand-card/70 border border-brand-border hover:border-brand-accent/50 hover:bg-brand-card transition-all text-center group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-brand-dark border border-brand-border mx-auto flex items-center justify-center text-brand-accent group-hover:scale-110 group-hover:bg-brand-accent group-hover:text-brand-dark transition-all mb-3">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-sm text-white group-hover:text-brand-accent transition-colors">{ind.name}</h4>
                  <p className="text-[10px] text-slate-400 mt-1">{ind.count}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 7: TECH STACK SHOWCASE */}
      <section className="py-20 bg-brand-card/30 border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="font-heading font-bold text-xs uppercase tracking-widest text-slate-400 mb-8">
            Powered by Modern Enterprise Technologies
          </h3>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {techStack.map((tech, idx) => (
              <div
                key={idx}
                className={`px-4 py-2.5 rounded-xl bg-brand-card border ${tech.color} text-xs font-semibold flex items-center gap-2 hover:scale-105 transition-transform`}
              >
                <span>{tech.name}</span>
                <span className="text-[10px] opacity-70">({tech.category})</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: PRODUCT ROADMAP 2026-2030 */}
      <section className="py-24 bg-brand-dark border-t border-brand-border relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="px-3 py-1 rounded-lg bg-brand-highlight/20 border border-brand-highlight/40 text-xs font-semibold text-brand-highlight uppercase tracking-wider">
              Strategic Vision
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white mt-3">
              Product Roadmap (2026 – 2030)
            </h2>
            <p className="text-slate-300 text-sm mt-2">
              Our long-term commitment to evolving digital commerce software infrastructure.
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-brand-border -translate-y-1/2 z-0"></div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 relative z-10">
              {roadmap.map((item) => (
                <div
                  key={item.year}
                  onClick={() => setSelectedRoadmapYear(item.year)}
                  className={`p-6 rounded-2xl border transition-all cursor-pointer ${
                    selectedRoadmapYear === item.year
                      ? 'bg-brand-card border-brand-primary shadow-glow-primary scale-105'
                      : 'bg-brand-card/50 border-brand-border hover:border-slate-500'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${item.accent}`}>
                      {item.year}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">{item.status}</span>
                  </div>
                  <h4 className="font-bold text-sm text-white mb-2">{item.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.details}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: TESTIMONIALS */}
      <section className="py-24 bg-brand-card/30 border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white">
              Trusted by Innovators & Business Leaders
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div key={idx} className="p-8 rounded-3xl bg-brand-card border border-brand-border flex flex-col justify-between">
                <div>
                  <div className="flex gap-1 text-brand-highlight mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-slate-300 text-sm italic leading-relaxed mb-6">"{t.quote}"</p>
                </div>

                <div className="pt-4 border-t border-brand-border/60 flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-sm text-white">{t.author}</h4>
                    <p className="text-xs text-slate-400">{t.role}</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-400 text-xs font-mono font-bold">
                    {t.metrics}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: CALL TO ACTION BANNER */}
      <section className="py-24 bg-gradient-to-b from-brand-dark via-brand-card to-brand-dark border-t border-brand-border relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-brand-primary to-brand-accent p-0.5 mx-auto mb-6">
            <div className="w-full h-full bg-brand-dark rounded-[14px] flex items-center justify-center text-brand-accent">
              <Sparkles className="w-8 h-8 animate-pulse" />
            </div>
          </div>

          <h2 className="font-heading font-bold text-3xl sm:text-5xl text-white mb-6">
            Ready to Digitize & Scale Your Business?
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Partner with ThinkinIT Technologies today. Experience live platform demos, white-label apps, and custom software architecture built for your goals.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onOpenDemo}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent text-white font-bold rounded-2xl shadow-glow-primary hover:scale-[1.03] active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              <span>Request Platform Demo</span>
            </button>

            <Link
              to="/contact"
              className="w-full sm:w-auto px-8 py-4 bg-brand-card border border-brand-border text-white font-bold rounded-2xl hover:border-brand-primary transition-all flex items-center justify-center gap-2"
            >
              <span>Contact Engineering Team</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
