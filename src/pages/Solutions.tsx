import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  Scissors, 
  Shirt, 
  Dumbbell, 
  Stethoscope, 
  GraduationCap, 
  KeyRound, 
  Building2, 
  Zap, 
  CheckCircle2, 
  AlertCircle, 
  TrendingUp, 
  Sparkles, 
  ArrowRight 
} from 'lucide-react';

interface SolutionsProps {
  onOpenDemo: (industry?: string) => void;
}

export const Solutions: React.FC<SolutionsProps> = ({ onOpenDemo }) => {
  const [searchParams] = useSearchParams();
  const industryParam = searchParams.get('ind');

  const industryData = [
    {
      id: 'barber',
      name: 'Barber Shops & Salons',
      icon: Scissors,
      problem: 'High appointment no-show rates, manual phone booking chaos, unorganized barber commissions, and lack of customer retention.',
      solution: 'Custom white-label iOS/Android appointment app, automated WhatsApp reminders, upfront slot booking deposits, and automatic staff commission split POS.',
      benefits: ['75% reduction in appointment no-shows', '+35% increase in repeat customer bookings', 'Zero end-of-day commission miscalculations']
    },
    {
      id: 'laundry',
      name: 'Laundry & Dry Cleaning',
      icon: Shirt,
      problem: 'Complex garment status tracking, lost items during pickup/delivery, manual driver routing, and cash settlement delays.',
      solution: 'Hyperlocal customer pickup scheduling app, barcode garment tracking system, driver dispatch map, and digital receipts.',
      benefits: ['100% garment tracking visibility', '30% route optimization for drivers', 'Instant automated billing via SMS/WhatsApp']
    },
    {
      id: 'gym',
      name: 'Gyms & Fitness Studios',
      icon: Dumbbell,
      problem: 'Uncontrolled turnstile access, expired membership leaks, manual personal trainer scheduling, and cash management friction.',
      solution: 'Mobile QR digital pass access, automated recurring subscription charging, trainer booking engine, and attendance analytics.',
      benefits: ['Zero unauthorized door access', '+28% member renewal rate', 'Automated recurring billing powered by Stripe']
    },
    {
      id: 'healthcare',
      name: 'Healthcare & Clinics',
      icon: Stethoscope,
      problem: 'Overcrowded waiting rooms, lost patient prescription histories, manual follow-up reminders, and phone line bottlenecks.',
      solution: 'HIPAA-compliant online queue & tele-consultation portal, digital prescription storage, automated check-in kiosks, and SMS queue alerts.',
      benefits: ['50% reduced clinic waiting room clutter', 'Instant digital prescription dispatch', 'Improved patient satisfaction score']
    },
    {
      id: 'education',
      name: 'Education & Tutoring',
      icon: GraduationCap,
      problem: 'Disorganized student attendance logs, delayed fee payments, scattered homework distribution, and poor parent communication.',
      solution: 'Student LMS portal, automated tuition fee collection engine, digital attendance tracking, and parent mobile notification app.',
      benefits: ['On-time tuition fee payments', 'Seamless parent-teacher communication', 'Centralized study material repository']
    },
    {
      id: 'rental',
      name: 'Rental & Equipment Fleet',
      icon: KeyRound,
      problem: 'Equipment damage disputes, late return penalties uncollected, manual paper contracts, and double-booking errors.',
      solution: 'Digital rental contract signing, real-time fleet calendar availability, automatic security deposit holds, and asset damage logs.',
      benefits: ['Zero double-booking errors', 'Automated security deposit authorization', 'Complete digital audit history']
    },
    {
      id: 'hospitality',
      name: 'Hospitality & Boutique Stay',
      icon: Building2,
      problem: 'High OTA commission fees (15-25%), slow room service ordering, manual front-desk check-in queues.',
      solution: 'Direct commission-free room booking engine, guest QR code room service ordering, and contactless check-in app.',
      benefits: ['Saves 20% in third-party OTA commissions', '+40% increase in room service orders', 'Fast contactless guest check-in']
    },
    {
      id: 'construction',
      name: 'Construction & Contracting',
      icon: Zap,
      problem: 'Field worker attendance fraud, delayed site material requests, unbilled contractor hours, and project milestone delays.',
      solution: 'Geo-fenced GPS field clock-in app, digital material requisition workflow, and project milestone billing engine.',
      benefits: ['Accurate GPS site attendance logs', 'Faster project milestone billing', 'Eliminates material ordering delays']
    },
  ];

  const [selectedInd, setSelectedInd] = useState(industryData[0].id);

  useEffect(() => {
    if (industryParam) {
      const match = industryData.find((i) => i.id.toLowerCase() === industryParam.toLowerCase());
      if (match) setSelectedInd(match.id);
    }
  }, [industryParam]);

  const current = industryData.find((i) => i.id === selectedInd) || industryData[0];

  return (
    <div className="pt-24 pb-20 bg-brand-dark min-h-screen">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <span className="px-3 py-1 rounded-full bg-brand-accent/20 text-brand-accent border border-brand-accent/30 text-xs font-bold uppercase tracking-wider">
          Tailored Digital Solutions
        </span>
        <h1 className="font-heading font-extrabold text-4xl sm:text-6xl text-white mt-4 mb-4">
          Industry-Specific Software Solutions
        </h1>
        <p className="text-slate-300 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
          Every vertical industry has unique operational friction. Explore how ThinkinIT solves specific pain points for your sector.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Industry Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 mb-12 bg-brand-card/60 p-2 rounded-2xl border border-brand-border">
          {industryData.map((ind) => {
            const Icon = ind.icon;
            const isSelected = selectedInd === ind.id;
            return (
              <button
                key={ind.id}
                onClick={() => setSelectedInd(ind.id)}
                className={`p-3 rounded-xl text-center flex flex-col items-center gap-2 transition-all ${
                  isSelected
                    ? 'bg-gradient-to-b from-brand-primary to-brand-secondary text-white shadow-glow-primary scale-105 font-bold'
                    : 'text-slate-400 hover:text-white hover:bg-brand-dark/50 font-medium'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[11px] leading-tight">{ind.name.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Industry Card Breakdown */}
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-brand-border mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-2xl bg-brand-primary/20 text-brand-primary flex items-center justify-center border border-brand-primary/40">
              <current.icon className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white">{current.name} Solution Suite</h2>
              <p className="text-xs text-brand-accent font-semibold">Turnkey SaaS Engine & Custom Mobile Apps</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Box 1: The Problem */}
            <div className="p-6 rounded-2xl bg-rose-500/10 border border-rose-500/30 space-y-3">
              <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
                <AlertCircle className="w-5 h-5" />
                <span>Industry Challenges</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {current.problem}
              </p>
            </div>

            {/* Box 2: The ThinkinIT Solution */}
            <div className="p-6 rounded-2xl bg-brand-primary/10 border border-brand-primary/30 space-y-3">
              <div className="flex items-center gap-2 text-brand-primary font-bold text-sm">
                <Sparkles className="w-5 h-5" />
                <span>ThinkinIT Solution</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {current.solution}
              </p>
            </div>

            {/* Box 3: Key Outcomes */}
            <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 space-y-3">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                <TrendingUp className="w-5 h-5" />
                <span>Measurable Outcomes</span>
              </div>
              <ul className="space-y-2">
                {current.benefits.map((b, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-brand-border flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="font-heading font-bold text-white text-base">Want to see the {current.name} demo live?</h4>
              <p className="text-xs text-slate-400">Our platform architects will walk you through a live sandbox environment.</p>
            </div>

            <button
              onClick={() => onOpenDemo(current.name)}
              className="px-6 py-3.5 bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent text-white font-bold text-xs rounded-xl shadow-glow-primary hover:scale-105 transition-all flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Book {current.name} Demo</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
