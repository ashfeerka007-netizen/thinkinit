import React, { useState } from 'react';
import { 
  Dumbbell, 
  Scissors, 
  Calculator, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight, 
  ChevronDown, 
  HelpCircle, 
  ShieldCheck, 
  Zap, 
  Smartphone, 
  Server, 
  Receipt,
  QrCode,
  Users,
  Calendar,
  Layers,
  Database
} from 'lucide-react';

interface ProductsProps {
  onOpenDemo: (productName?: string) => void;
}

export const Products: React.FC<ProductsProps> = ({ onOpenDemo }) => {
  const [activeProduct, setActiveProduct] = useState<'gym' | 'salon' | 'accounting'>('gym');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const productList = [
    {
      id: 'gym' as const,
      name: 'Gym Management Software',
      icon: Dumbbell,
      tag: 'Fitness & Health Clubs',
      color: 'from-purple-500 to-indigo-600',
      badgeColor: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
      headline: 'End-to-End Membership & Biometric Attendance Automation',
      summary: 'Designed specifically for standalone gyms, multi-branch fitness centers, and crossfit studios. Eliminates manual logbooks, prevents membership fee leaks, and streamlines trainer allocations.',
      features: [
        'Biometric, RFID & QR Attendance Machine Integration',
        'Automated WhatsApp & SMS Membership Expiry Notifications',
        'Multi-Plan Membership Billing (Monthly, Quarterly, Annual, Personal Training)',
        'Diet & Workout Routine Scheduler for Trainers',
        'Member Mobile Portal for Attendance & Invoices',
        'Daily Revenue, Expense & Profit/Loss Financial Ledger',
        'Staff Attendance, Shifts & Commission Calculation',
        'Locker Allotment & Supplement Inventory POS'
      ],
      benefits: [
        'Recovers up to 25% lost revenue from missed membership renewals',
        'Reduces front-desk check-in friction to under 2 seconds per member',
        'Provides instant real-time member occupancy insights'
      ]
    },
    {
      id: 'salon' as const,
      name: 'Salon Queue Management Software',
      icon: Scissors,
      tag: 'Salons, Barbers & Spas',
      color: 'from-cyan-500 to-blue-600',
      badgeColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
      headline: 'Real-Time Digital Token & Walk-In Queue System',
      summary: 'Smart waitlist and appointment management for barber shops, unisex salons, and wellness spas. Eliminates crowded waiting rooms by allowing customers to track their queue position live on their phones.',
      features: [
        'Front-Desk Tablet / QR Code Walk-In Token Generator',
        'Live WhatsApp Position Alerts ("You are 2nd in line — please arrive in 10 mins")',
        'Stylist Chair & Service Station Live Status Dashboard',
        'Custom Service Menu Pricing with Add-on Packages',
        'Automated Commission & Tip Split Tracking for Hair Stylists',
        'Customer Loyalty History & Preferred Stylist Matching',
        'Daily Cash/UPI Reconciliation & Summary Reports',
        'No App Download Required for End-Customers'
      ],
      benefits: [
        'Increases daily customer throughput by 35% during peak hours',
        'Completely eliminates customer waiting anxiety and walkouts',
        'Transparent stylist commission calculations build staff trust'
      ]
    },
    {
      id: 'accounting' as const,
      name: 'Accounting Solution for Small Retail',
      icon: Calculator,
      tag: 'Retailers, Stores & Traders',
      color: 'from-emerald-500 to-teal-600',
      badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
      headline: 'Simplified GST Invoicing, Barcode POS & Inventory',
      summary: 'Built for independent supermarkets, apparel boutiques, electronic shops, and general retail stores. An intuitive POS and bookkeeping platform that requires zero prior accounting knowledge.',
      features: [
        'High-Speed Barcode Billing with Thermal Printer Support',
        'Automated GST Tax Invoicing (CGST, SGST, IGST calculation)',
        'Real-Time Low Stock Alerts & Batch Expiry Tracking',
        'Customer Digital Khata (Credit Ledger) & Automatic Payment Reminders',
        'Vendor Purchase Order Management & Goods Received Notes (GRN)',
        'Multi-Payment Split (Cash, UPI, Credit Card, Due Balance)',
        'One-Click GSTR-1, GSTR-3B Compliant Export Reports',
        'Offline-First Mode with Automatic Cloud Synchronization'
      ],
      benefits: [
        'Reduces customer checkout time to under 10 seconds per bill',
        'Prevents stock theft and inventory loss through real-time reconciliation',
        'Saves days of manual accountant work each month for tax filing'
      ]
    }
  ];

  const currentProd = productList.find((p) => p.id === activeProduct) || productList[0];

  const faqs = [
    {
      q: "Can ThinkinIT products integrate with our existing hardware?",
      a: "Yes. Our software seamlessly integrates with standard USB/Bluetooth thermal receipt printers, barcode scanners, cash drawers, and fingerprint/face-recognition biometric attendance terminals."
    },
    {
      q: "How quickly can our business go live with these solutions?",
      a: "Most businesses go live within 24 to 48 hours. Our engineering team assists with bulk customer/inventory data imports, hardware pairing, and on-site or remote staff training."
    },
    {
      q: "Is an internet connection mandatory at all times?",
      a: "Our Retail Accounting POS includes an Offline-First architecture that allows you to continue billing even during internet outages, syncing automatically once connectivity restores."
    },
    {
      q: "Can the software be customized for our specific business workflow?",
      a: "Yes! Since all three products are built in-house by ThinkinIT Technologies, we can customize fields, invoice layouts, loyalty rules, and reports to match your exact business requirements."
    }
  ];

  return (
    <div className="pt-36 sm:pt-44 pb-24 bg-[#060919] min-h-screen text-slate-100">
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <span className="px-4 py-1.5 rounded-full bg-brand-primary/20 text-brand-cyan border border-brand-primary/30 text-xs font-bold uppercase tracking-wider">
          In-House Software Products
        </span>
        <h1 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white mt-5 mb-5">
          Software Solutions Engineered for <span className="gradient-text">Local Enterprises</span>
        </h1>
        <p className="text-slate-300 text-sm sm:text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
          Explore our specialized in-house SaaS platforms created to automate everyday administrative operations, elevate customer experience, and maximize profit margins.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Product Navigation Switcher */}
        <div className="flex flex-wrap items-center justify-center gap-3 p-1.5 bg-[#0E1430] border border-brand-border rounded-2xl max-w-2xl mx-auto">
          {productList.map((prod) => {
            const Icon = prod.icon;
            const isActive = activeProduct === prod.id;
            return (
              <button
                key={prod.id}
                onClick={() => setActiveProduct(prod.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-brand-primary to-brand-secondary text-white shadow-glow-primary'
                    : 'text-slate-400 hover:text-white hover:bg-[#060919]/60'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{prod.name}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Product In-Depth Feature Panel */}
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-brand-border relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className={`px-3 py-1 rounded-md text-xs font-mono font-bold border ${currentProd.badgeColor}`}>
                {currentProd.tag}
              </span>

              <h2 className="font-heading font-bold text-2xl sm:text-4xl text-white leading-tight">
                {currentProd.headline}
              </h2>

              <p className="text-slate-300 text-sm leading-relaxed">
                {currentProd.summary}
              </p>

              {/* Feature Highlights Grid */}
              <div className="space-y-3 pt-2">
                <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-slate-400">
                  Core System Capabilities:
                </h4>
                <div className="grid grid-cols-1 gap-2.5">
                  {currentProd.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-brand-accent flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Business Benefits */}
              <div className="p-4 rounded-2xl bg-[#03050D] border border-brand-border space-y-2">
                <h5 className="font-bold text-xs text-white">Measurable Business Impact:</h5>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {currentProd.benefits.map((ben, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan"></span>
                      <span>{ben}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center gap-4">
                <button
                  onClick={() => onOpenDemo(currentProd.name)}
                  className="w-full sm:w-auto px-7 py-3.5 bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-cyan text-white text-xs font-bold rounded-xl shadow-glow-primary hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-brand-highlight" />
                  <span>Schedule Live Interactive Demo</span>
                </button>
              </div>
            </div>

            {/* Visual Interactive Dashboard UI Mockup Frame */}
            <div className="bg-[#03050D] p-6 rounded-2xl border border-brand-border space-y-4 shadow-2xl relative">
              <div className="flex items-center justify-between border-b border-brand-border pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                </div>
                <span className="text-[11px] font-mono text-slate-400">{currentProd.name} • Admin Console</span>
              </div>

              {activeProduct === 'gym' && (
                <div className="space-y-3 pt-2 text-xs">
                  <div className="p-4 rounded-xl bg-[#0E1430] border border-brand-border/60 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase">Today's Check-in Count</span>
                      <h4 className="font-heading font-bold text-xl text-brand-cyan">342 Members</h4>
                    </div>
                    <span className="px-2.5 py-1 rounded bg-purple-500/20 text-purple-300 font-mono text-[11px]">
                      Biometrics Synced
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 bg-[#0E1430] rounded-xl border border-brand-border/60">
                      <span className="text-[10px] text-slate-400">Expiring in 7 Days</span>
                      <h5 className="font-bold text-sm text-amber-400 mt-0.5">18 Members</h5>
                    </div>
                    <div className="p-3 bg-[#0E1430] rounded-xl border border-brand-border/60">
                      <span className="text-[10px] text-slate-400">Renewal Collection</span>
                      <h5 className="font-bold text-sm text-emerald-400 mt-0.5">₹1,45,000</h5>
                    </div>
                  </div>

                  <div className="p-3 bg-brand-primary/10 border border-brand-primary/30 rounded-xl text-[11px] text-slate-300">
                    <strong className="text-brand-cyan">Automated Action:</strong> WhatsApp renewal invoice with payment link dispatched to 18 members automatically.
                  </div>
                </div>
              )}

              {activeProduct === 'salon' && (
                <div className="space-y-3 pt-2 text-xs">
                  <div className="p-4 rounded-xl bg-[#0E1430] border border-brand-border/60 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase">Live Queue Token</span>
                      <h4 className="font-heading font-bold text-xl text-brand-accent">Token #42 (In Service)</h4>
                    </div>
                    <span className="px-2.5 py-1 rounded bg-cyan-500/20 text-cyan-300 font-mono text-[11px]">
                      4 Waiting (Avg 12m)
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 bg-[#0E1430] rounded-xl border border-brand-border/60">
                      <span className="text-[10px] text-slate-400">Active Stylists</span>
                      <h5 className="font-bold text-sm text-white mt-0.5">5 Chairs Occupied</h5>
                    </div>
                    <div className="p-3 bg-[#0E1430] rounded-xl border border-brand-border/60">
                      <span className="text-[10px] text-slate-400">Total Services Today</span>
                      <h5 className="font-bold text-sm text-brand-cyan mt-0.5">68 Completed</h5>
                    </div>
                  </div>

                  <div className="p-3 bg-brand-cyan/10 border border-brand-cyan/30 rounded-xl text-[11px] text-slate-300">
                    <strong className="text-brand-cyan">Queue SMS Engine:</strong> "Token #44: You are 2nd in line. Estimated service time: 4:15 PM."
                  </div>
                </div>
              )}

              {activeProduct === 'accounting' && (
                <div className="space-y-3 pt-2 text-xs">
                  <div className="p-4 rounded-xl bg-[#0E1430] border border-brand-border/60 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase">Today's Total Billing</span>
                      <h4 className="font-heading font-bold text-xl text-emerald-400">₹48,250.00</h4>
                    </div>
                    <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[11px]">
                      114 Invoices
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 bg-[#0E1430] rounded-xl border border-brand-border/60">
                      <span className="text-[10px] text-slate-400">GST Collected (Today)</span>
                      <h5 className="font-bold text-sm text-white mt-0.5">₹4,342.50</h5>
                    </div>
                    <div className="p-3 bg-[#0E1430] rounded-xl border border-brand-border/60">
                      <span className="text-[10px] text-slate-400">Low Stock SKUs</span>
                      <h5 className="font-bold text-sm text-rose-400 mt-0.5">6 Items to Reorder</h5>
                    </div>
                  </div>

                  <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-[11px] text-slate-300">
                    <strong className="text-emerald-400">Tax Compliance:</strong> Monthly GSTR-1 and GSTR-3B ledger auto-compiled for one-click accountant export.
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Product Comparison Matrix */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h3 className="font-heading font-bold text-2xl text-white">Compare Our 3 Software Solutions</h3>
            <p className="text-slate-300 text-xs mt-1">Built with high-performance standards to match specific industry operations.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-[#0E1430] border border-brand-border space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-purple-500/20 text-purple-400">
                  <Dumbbell className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">Gym Management</h4>
                  <span className="text-[10px] text-slate-400">Recurring Memberships</span>
                </div>
              </div>
              <ul className="space-y-2 text-xs text-slate-300 border-t border-brand-border/60 pt-4">
                <li>• Biometric hardware SDK</li>
                <li>• WhatsApp fee reminders</li>
                <li>• Trainer commission calculation</li>
                <li>• Multi-branch support</li>
              </ul>
              <button
                onClick={() => onOpenDemo('Gym Management Software')}
                className="w-full py-2.5 bg-purple-500/20 hover:bg-purple-500 text-purple-300 hover:text-white text-xs font-semibold rounded-xl transition-colors"
              >
                Inquire for Gyms
              </button>
            </div>

            <div className="p-6 rounded-2xl bg-[#0E1430] border border-brand-border space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-cyan-500/20 text-cyan-400">
                  <Scissors className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">Salon Queue System</h4>
                  <span className="text-[10px] text-slate-400">Smart Waitlists</span>
                </div>
              </div>
              <ul className="space-y-2 text-xs text-slate-300 border-t border-brand-border/60 pt-4">
                <li>• QR code digital tokens</li>
                <li>• Live WhatsApp wait time</li>
                <li>• Stylist performance metrics</li>
                <li>• Zero customer app download</li>
              </ul>
              <button
                onClick={() => onOpenDemo('Salon Queue Management Software')}
                className="w-full py-2.5 bg-cyan-500/20 hover:bg-cyan-500 text-cyan-300 hover:text-black text-xs font-semibold rounded-xl transition-colors"
              >
                Inquire for Salons
              </button>
            </div>

            <div className="p-6 rounded-2xl bg-[#0E1430] border border-brand-border space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400">
                  <Calculator className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">Retail Accounting</h4>
                  <span className="text-[10px] text-slate-400">Invoicing & Inventory POS</span>
                </div>
              </div>
              <ul className="space-y-2 text-xs text-slate-300 border-t border-brand-border/60 pt-4">
                <li>• Fast barcode thermal billing</li>
                <li>• Automated GST calculations</li>
                <li>• Customer credit (Khata) ledger</li>
                <li>• Offline-first synchronization</li>
              </ul>
              <button
                onClick={() => onOpenDemo('Retail Accounting Solution')}
                className="w-full py-2.5 bg-emerald-500/20 hover:bg-emerald-500 text-emerald-300 hover:text-black text-xs font-semibold rounded-xl transition-colors"
              >
                Inquire for Retail POS
              </button>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="max-w-4xl mx-auto pt-8">
          <div className="text-center mb-10">
            <h3 className="font-heading font-bold text-2xl text-white">Frequently Asked Product Questions</h3>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-[#0E1430] border border-brand-border rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-5 text-left font-bold text-sm text-white flex items-center justify-between gap-4"
                >
                  <span className="flex items-center gap-2.5">
                    <HelpCircle className="w-4 h-4 text-brand-cyan" />
                    {faq.q}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${openFaq === idx ? 'rotate-180 text-brand-cyan' : ''}`} />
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
