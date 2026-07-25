import React, { useState } from 'react';
import { 
  Store, 
  Smartphone, 
  Layers, 
  CalendarDays, 
  Users, 
  Cpu, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight, 
  ChevronDown, 
  HelpCircle,
  Calculator,
  ShieldCheck,
  Zap,
  Globe
} from 'lucide-react';

interface ProductsProps {
  onOpenDemo: () => void;
}

export const Products: React.FC<ProductsProps> = ({ onOpenDemo }) => {
  const [activeProduct, setActiveProduct] = useState('marketplace');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [pricingTier, setPricingTier] = useState<'starter' | 'growth' | 'enterprise'>('growth');
  const [locationCount, setLocationCount] = useState(3);

  const productList = [
    {
      id: 'marketplace',
      name: 'Local Marketplace Platform',
      icon: Store,
      badge: 'Core SaaS',
      headline: 'Hyperlocal Multi-Vendor Marketplace Infrastructure',
      summary: 'Connect local customers with nearby service providers, laundries, salons, clinics, and grocery vendors with real-time location mapping and automated dispatch.',
      features: [
        'Geo-fenced Multi-Vendor Directory & Catalog',
        'Customer iOS & Android Native Mobile Apps',
        'Merchant Partner Management Dashboard',
        'Automated Order & Rider Dispatch System',
        'Split Payment Gateways & Wallet Support',
        'Localized Delivery & Radius Configuration'
      ],
      benefits: [
        'Increases local vendor revenue by up to 45%',
        'Reduces order fulfillment time by 30%',
        'Complete brand independence with white label custom domain'
      ]
    },
    {
      id: 'whitelabel',
      name: 'White Label Business Apps',
      icon: Smartphone,
      badge: 'Turnkey App',
      headline: 'Custom Branded Native iOS, Android & Web Platforms',
      summary: 'Launch your own branded business application across App Store, Google Play, and Web without writing code. Fully customized under your logo and design tokens.',
      features: [
        'Custom App Icon, Colors & Domain Mapping',
        'Push Notification Marketing Campaign Tool',
        'In-App Customer Chat & Support Widget',
        'Integrated Booking & Invoicing Engine',
        'Automated Customer Loyalty Points Program',
        'Biometric & Social Auth (Apple, Google, SMS)'
      ],
      benefits: [
        'Go live in under 14 days with zero dev overhead',
        'High customer retention via branded push notifications',
        'Full ownership of customer database and transaction logs'
      ]
    },
    {
      id: 'erp',
      name: 'Business ERP & CRM Platform',
      icon: Layers,
      badge: 'Enterprise OS',
      headline: 'All-In-One Operations & Financial Management',
      summary: 'Streamline stock inventory, staff shift schedules, automated customer invoicing, commissions, and multi-location financial analytics in one unified dashboard.',
      features: [
        'Real-Time Multi-Location Inventory Sync',
        'Staff Roster & Commission Calculator',
        'Omnichannel CRM with Customer Lifetime Value',
        'Automated GST / Tax Invoice Generation',
        'Supplier Purchase Orders & Stock Alerts',
        'Role-Based Staff Access Control (RBAC)'
      ],
      benefits: [
        'Eliminates stock leaks and manual inventory audits',
        'Saves 15+ hours per week on staff payroll & commissions',
        'Comprehensive audit logs for complete financial peace of mind'
      ]
    },
    {
      id: 'booking',
      name: 'Smart Booking Platform',
      icon: CalendarDays,
      badge: 'Smart Engine',
      headline: 'Automated Calendar & Resource Scheduling Engine',
      summary: 'Intelligent appointment booking engine supporting resource allocation, staff availability, deposit payments, and automated SMS/WhatsApp reminders.',
      features: [
        '24/7 Online Customer Appointment Slotting',
        'Staff Skill & Resource Matching Logic',
        'Automated WhatsApp & SMS Reminder Workflows',
        'No-Show Protection with Upfront Deposits',
        'Google Calendar & Outlook Sync',
        'Multi-Timezone & Buffer Time Controls'
      ],
      benefits: [
        'Reduces appointment no-shows by up to 75%',
        'Maximizes staff calendar utilization rate',
        'Frees up front-desk staff from phone booking calls'
      ]
    },
    {
      id: 'ai-assistant',
      name: 'AI Business Assistant (Next-Gen)',
      icon: Cpu,
      badge: 'AI Innovation',
      headline: 'Predictive Business Intelligence & AI Assistant',
      summary: 'Autonomous AI assistant that answers customer questions, generates sales summaries, predicts inventory reorder dates, and suggests pricing adjustments.',
      features: [
        '24/7 AI Customer Support Chatbot',
        'Predictive Demand & Inventory Reorder Alerts',
        'Automated Social Media & Marketing Generator',
        'Natural Language Sales & Revenue Querying',
        'Customer Sentiment & Review Analysis',
        'Voice Assistant Integration for Staff'
      ],
      benefits: [
        'Provides instant customer responses 24/7',
        'Identifies high-margin upsell opportunities automatically',
        'Acts as a virtual COO for small business owners'
      ]
    },
  ];

  const currentProd = productList.find((p) => p.id === activeProduct) || productList[0];

  const faqs = [
    {
      q: "Can ThinkinIT products be customized for my specific business model?",
      a: "Yes! All ThinkinIT SaaS platforms are built on modular microservices. We tailor workflows, fields, payment options, and mobile app UI to match your exact business requirements."
    },
    {
      q: "How long does it take to deploy a White Label Marketplace App?",
      a: "Typical deployment takes between 7 to 14 business days, including app store submission, domain setup, payment gateway configuration, and staff training."
    },
    {
      q: "Is my customer data isolated and secure?",
      a: "Absolutely. We enforce strict database isolation, SOC2 encryption protocols, and JWT token authentication. You own 100% of your business and customer data."
    },
    {
      q: "Does ThinkinIT support multi-location business chains?",
      a: "Yes. Our Business ERP and Marketplace platforms natively support multi-branch management, localized inventories, regional taxes, and master admin analytics."
    },
  ];

  // Dynamic pricing calculation based on locations
  const calculatePrice = () => {
    const base = pricingTier === 'starter' ? 49 : pricingTier === 'growth' ? 149 : 399;
    return base + (locationCount - 1) * 25;
  };

  return (
    <div className="pt-24 pb-20 bg-brand-dark min-h-screen">
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <span className="px-3 rounded-full py-1 bg-brand-primary/20 text-brand-primary border border-brand-primary/30 text-xs font-bold uppercase tracking-wider">
          Software Products Portfolio
        </span>
        <h1 className="font-heading font-extrabold text-4xl sm:text-6xl text-white mt-4 mb-4">
          Enterprise SaaS Products Built for Growth
        </h1>
        <p className="text-slate-300 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
          From multi-vendor hyperlocal portals to native white-label apps and AI assistants, explore our software solutions built to modernize digital business.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Interactive Product Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12 bg-brand-card/60 p-2 rounded-2xl border border-brand-border">
          {productList.map((prod) => {
            const Icon = prod.icon;
            const isActive = activeProduct === prod.id;
            return (
              <button
                key={prod.id}
                onClick={() => setActiveProduct(prod.id)}
                className={`flex items-center gap-2.5 px-5 py-3 rounded-xl text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-brand-primary to-brand-secondary text-white shadow-glow-primary'
                    : 'text-slate-300 hover:text-white hover:bg-brand-dark/60'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{prod.name}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Product Detail Showcase */}
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-brand-border mb-20 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="px-3 py-1 rounded-md bg-brand-accent/20 text-brand-accent text-xs font-mono font-bold">
                {currentProd.badge}
              </span>
              <h2 className="font-heading font-bold text-2xl sm:text-4xl text-white leading-tight">
                {currentProd.headline}
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                {currentProd.summary}
              </p>

              {/* Feature Checklist */}
              <div className="space-y-2.5 pt-2">
                <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-slate-400 mb-3">Key Technical Features</h4>
                {currentProd.features.map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-xs text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-brand-accent flex-shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
                <button
                  onClick={onOpenDemo}
                  className="w-full sm:w-auto px-6 py-3.5 bg-gradient-to-r from-brand-primary to-brand-secondary text-white text-xs font-bold rounded-xl shadow-glow-primary hover:scale-105 transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Request Live Demo</span>
                </button>

                <div className="text-xs text-slate-400">
                  <span>Deployment: <strong>14 Days</strong></span> • <span>Cloud Multi-Tenant</span>
                </div>
              </div>
            </div>

            {/* Interactive Mockup & Platform Preview Placeholder */}
            <div className="bg-brand-dark/90 p-6 rounded-2xl border border-brand-border space-y-4 shadow-2xl relative group">
              <div className="flex items-center justify-between border-b border-brand-border/80 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                </div>
                <span className="text-[11px] font-mono text-slate-400">{currentProd.name} v2.4 Demo</span>
              </div>

              {/* Mock Dashboard Widgets */}
              <div className="space-y-3 pt-2">
                <div className="p-4 rounded-xl bg-brand-card border border-brand-border/60 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider">Active Monthly Orders</span>
                    <h4 className="font-heading font-bold text-xl text-brand-accent">14,280 Orders</h4>
                  </div>
                  <div className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-400 text-xs font-bold font-mono">
                    +24.5% MoM
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-xl bg-brand-card border border-brand-border/60">
                    <span className="text-[10px] text-slate-400">Avg Dispatch Time</span>
                    <h5 className="font-bold text-sm text-white mt-1">4.2 Minutes</h5>
                  </div>
                  <div className="p-3.5 rounded-xl bg-brand-card border border-brand-border/60">
                    <span className="text-[10px] text-slate-400">Customer Satisfaction</span>
                    <h5 className="font-bold text-sm text-brand-highlight mt-1">4.9 / 5.0 Rating</h5>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-brand-primary/10 border border-brand-primary/30 text-xs text-slate-300">
                  <strong className="text-brand-primary">Automated Intelligence:</strong> "System processed 420 bookings today across 8 merchant locations automatically."
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Pricing Estimator Calculator */}
        <section className="py-16 bg-brand-card/40 rounded-3xl border border-brand-border p-8 mb-20">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-highlight/20 text-brand-highlight text-xs font-bold mb-2">
              <Calculator className="w-3.5 h-3.5" /> Interactive Estimator
            </div>
            <h3 className="font-heading font-bold text-2xl sm:text-3xl text-white">
              Transparent Platform Investment Calculator
            </h3>
            <p className="text-slate-300 text-xs mt-1">
              Estimate your monthly software investment based on business locations and feature tier.
            </p>
          </div>

          <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-brand-dark p-6 sm:p-8 rounded-2xl border border-brand-border">
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-2">Select Plan Tier</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['starter', 'growth', 'enterprise'] as const).map((tier) => (
                    <button
                      key={tier}
                      onClick={() => setPricingTier(tier)}
                      className={`py-2 rounded-xl text-xs font-bold capitalize transition-all ${
                        pricingTier === tier
                          ? 'bg-brand-primary text-white'
                          : 'bg-brand-card text-slate-400 hover:text-white'
                      }`}
                    >
                      {tier}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-slate-300 mb-2">
                  <span>Number of Locations:</span>
                  <span className="text-brand-accent font-mono">{locationCount} Location(s)</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="20"
                  value={locationCount}
                  onChange={(e) => setLocationCount(parseInt(e.target.value))}
                  className="w-full accent-brand-primary bg-brand-card cursor-pointer"
                />
              </div>
            </div>

            <div className="p-6 rounded-xl bg-brand-card border border-brand-border text-center space-y-4">
              <span className="text-xs text-slate-400 font-medium">Estimated Software Investment</span>
              <div className="font-heading font-extrabold text-4xl text-white">
                ${calculatePrice()}<span className="text-sm font-normal text-slate-400">/mo</span>
              </div>
              <p className="text-[11px] text-slate-400">Includes white label mobile apps, multi-tenant cloud & 24/7 SLA</p>
              <button
                onClick={onOpenDemo}
                className="w-full py-3 bg-gradient-to-r from-brand-primary to-brand-secondary text-white text-xs font-bold rounded-xl shadow-glow-primary hover:opacity-90 transition-all"
              >
                Lock In This Rate with Demo
              </button>
            </div>
          </div>
        </section>

        {/* Product FAQ Accordion */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h3 className="font-heading font-bold text-2xl text-white">Frequently Asked Product Questions</h3>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-brand-card border border-brand-border rounded-2xl overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-5 text-left font-bold text-sm text-white flex items-center justify-between gap-4"
                >
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-brand-primary" />
                    {faq.q}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${openFaq === idx ? 'rotate-180 text-brand-primary' : ''}`} />
                </button>

                {openFaq === idx && (
                  <div className="px-5 pb-5 text-xs text-slate-300 leading-relaxed border-t border-brand-border/40 pt-3 animate-in fade-in">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
