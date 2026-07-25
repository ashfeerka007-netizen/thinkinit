import React from 'react';
import { 
  Target, 
  Eye, 
  Lightbulb, 
  ShieldCheck, 
  Sparkles, 
  Users, 
  Globe2, 
  Award, 
  CheckCircle2, 
  ArrowRight 
} from 'lucide-react';

interface AboutProps {
  onOpenDemo: () => void;
}

export const About: React.FC<AboutProps> = ({ onOpenDemo }) => {
  const coreValues = [
    { title: 'Innovation First', desc: 'We continuously push software boundaries using AI, microservices, and modern UX patterns to keep local businesses ahead of monopolies.', icon: Lightbulb },
    { title: 'Absolute Trust', desc: 'Bank-grade security, 100% data ownership, transparent pricing, and zero hidden lock-ins form the bedrock of our relationships.', icon: ShieldCheck },
    { title: 'Relentless Simplicity', desc: 'Complex platform architecture under the hood, but intuitive zero-training interfaces for non-technical business managers.', icon: Sparkles },
    { title: 'Hyper Intelligence', desc: 'Embedding AI assistance into everyday inventory, dispatch, and customer service workflows so businesses run smarter.', icon: Eye },
    { title: 'Professional Rigor', desc: 'Rigorous engineering benchmarks, 99.95% uptime guarantees, and dedicated technical account managers for every client.', icon: Award },
    { title: 'Infinite Scalability', desc: 'Architected from day one to grow seamlessly from 1 single location to thousands of multi-city franchises.', icon: Target },
  ];

  const milestones = [
    { year: '2024', title: 'Foundation & R&D', desc: 'ThinkinIT Technologies was founded by senior engineers aiming to democratize enterprise SaaS for local businesses.' },
    { year: '2025', title: 'Platform v1.0 Launch', desc: 'Deployed first hyperlocal marketplace engine powering 50+ merchants across barber, laundry, and health sectors.' },
    { year: '2026', title: 'White Label & AI Expansion', desc: 'Rolled out turnkey white-label mobile apps and integrated ThinkinAI assistant across all vertical solutions.' },
    { year: '2027+', title: 'Global SaaS Ecosystem', desc: 'Scaling multi-currency localized platforms into international markets across Asia, Europe, and North America.' },
  ];

  return (
    <div className="pt-24 pb-20 bg-brand-dark min-h-screen">
      {/* Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <span className="px-3 py-1 rounded-full bg-brand-primary/20 text-brand-primary border border-brand-primary/30 text-xs font-bold uppercase tracking-wider">
          Our Identity & Purpose
        </span>
        <h1 className="font-heading font-extrabold text-4xl sm:text-6xl text-white mt-4 mb-4">
          Architecting the Digital Future of Local Business
        </h1>
        <p className="text-slate-300 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
          At ThinkinIT Technologies, we believe every local business deserves enterprise-level digital infrastructure. We combine software innovation, AI intelligence, and human-centric design.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Mission & Vision Split */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-brand-border space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-brand-primary/20 text-brand-primary flex items-center justify-center border border-brand-primary/40">
              <Target className="w-6 h-6" />
            </div>
            <h2 className="font-heading font-bold text-2xl text-white">Our Mission</h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              To empower local service providers, merchants, and hyperlocal entrepreneurs with intuitive, AI-ready software platforms, white-label apps, and automated management tools that drive revenue growth and operational freedom.
            </p>
          </div>

          <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-brand-border space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-brand-accent/20 text-brand-accent flex items-center justify-center border border-brand-accent/40">
              <Eye className="w-6 h-6" />
            </div>
            <h2 className="font-heading font-bold text-2xl text-white">Our Vision</h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              To become the global standard for digital commerce infrastructure, powering millions of hyper-connected local businesses, smart marketplaces, and autonomous AI-assisted operations worldwide.
            </p>
          </div>
        </div>

        {/* Founder Philosophy & Culture */}
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-brand-border grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          <div className="lg:col-span-2 space-y-4">
            <span className="px-3 py-1 rounded-md bg-brand-highlight/20 text-brand-highlight text-xs font-mono font-bold">
              Founder Philosophy
            </span>
            <h3 className="font-heading font-bold text-2xl sm:text-3xl text-white">
              "Great software shouldn't be reserved only for Silicon Valley tech giants."
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Local businesses form the economic backbone of communities. Yet, most are forced to choose between clunky 10-year-old software or paying 20-30% commissions to third-party aggregator apps. We founded ThinkinIT to give local business owners back complete control over their customer relationships, brand identity, and profit margins.
            </p>
            <div className="pt-2 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-primary to-brand-accent flex items-center justify-center font-bold text-white text-sm">
                TI
              </div>
              <div>
                <h4 className="font-bold text-sm text-white">Engineering Leadership Team</h4>
                <p className="text-xs text-slate-400">ThinkinIT Technologies</p>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-brand-dark/90 border border-brand-border space-y-3">
            <h4 className="font-heading font-bold text-sm text-white flex items-center gap-2">
              <Users className="w-4 h-4 text-brand-primary" /> Engineering Culture
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-center gap-2">• Zero compromise on code quality</li>
              <li className="flex items-center gap-2">• Mobile-first responsive perfection</li>
              <li className="flex items-center gap-2">• Transparent customer communication</li>
              <li className="flex items-center gap-2">• Continuous learning & AI adoption</li>
            </ul>
          </div>
        </div>

        {/* Core Values */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-heading font-bold text-3xl text-white">Our Core Pillars & Values</h2>
            <p className="text-slate-300 text-xs mt-2">The principles that guide every feature we build.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((v, i) => {
              const Icon = v.icon;
              return (
                <div key={i} className="p-6 rounded-2xl bg-brand-card border border-brand-border hover:border-brand-primary/40 transition-all">
                  <div className="w-10 h-10 rounded-xl bg-brand-primary/10 text-brand-primary flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-base text-white mb-2">{v.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Milestones */}
        <div className="py-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-heading font-bold text-3xl text-white">Company Milestones</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {milestones.map((m, i) => (
              <div key={i} className="p-6 rounded-2xl bg-brand-card/70 border border-brand-border relative">
                <span className="text-2xl font-extrabold text-brand-primary font-heading block mb-2">{m.year}</span>
                <h4 className="font-bold text-sm text-white mb-1">{m.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
