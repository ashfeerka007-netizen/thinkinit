import React from 'react';
import { 
  Target, 
  Eye, 
  Lightbulb, 
  ShieldCheck, 
  Sparkles, 
  Users, 
  Award, 
  Code2, 
  Terminal, 
  Dumbbell, 
  Scissors, 
  Calculator, 
  ArrowRight 
} from 'lucide-react';
import { ThinkinITLogo } from '../components/ThinkinITLogo';

interface AboutProps {
  onOpenDemo: () => void;
}

export const About: React.FC<AboutProps> = ({ onOpenDemo }) => {
  const coreValues = [
    { title: 'Pragmatic Engineering', desc: 'We build robust software designed to solve concrete operational bottlenecks for local enterprises rather than chasing transient tech fads.', icon: Lightbulb },
    { title: 'Full Technical Transparency', desc: 'From architecture designs to pricing and project milestones, we communicate openly with our clients and students at every stage.', icon: ShieldCheck },
    { title: 'Simplicity for End Users', desc: 'Under the hood lies high-performance engineering; on the surface, clean, zero-training interfaces for busy store and gym operators.', icon: Sparkles },
    { title: 'Practical Hands-on Pedagogy', desc: 'We bridge academia and industry by teaching actual software development through live code writing, debugging, and production deployments.', icon: Code2 },
    { title: 'Dedicated Long-Term Support', desc: 'Software is living infrastructure. We provide reliable maintenance, feature updates, and SLA guarantees for all our enterprise deployments.', icon: Award },
    { title: 'High-Velocity Execution', desc: 'Rapid prototyping and fast-track iterations enable our clients to launch production-grade software in days rather than months.', icon: Target },
  ];

  return (
    <div className="pt-36 sm:pt-44 pb-24 bg-[#060919] min-h-screen text-slate-100">
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <span className="px-4 py-1.5 rounded-full bg-brand-primary/20 text-brand-cyan border border-brand-primary/30 text-xs font-bold uppercase tracking-wider">
          About ThinkinIT Technologies
        </span>
        <h1 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white mt-5 mb-5">
          Innovate, Integrate, <span className="gradient-text">Elevate</span>
        </h1>
        <p className="text-slate-300 text-sm sm:text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
          ThinkinIT Technologies is a modern B2B software engineering and technical education firm dedicated to powering local businesses with specialized SaaS tools while training the next generation of full-stack developers.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Mission & Vision Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-brand-border space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-brand-primary/20 text-brand-cyan flex items-center justify-center border border-brand-primary/40">
              <Target className="w-6 h-6" />
            </div>
            <h2 className="font-heading font-bold text-2xl text-white">Our Mission</h2>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              To equip independent local businesses with powerful, purpose-built SaaS software that automates manual bookkeeping, queueing, and member management — while mentoring ambitious developers into competent, job-ready engineers through practical project-driven training.
            </p>
          </div>

          <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-brand-border space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-brand-accent/20 text-brand-accent flex items-center justify-center border border-brand-accent/40">
              <Eye className="w-6 h-6" />
            </div>
            <h2 className="font-heading font-bold text-2xl text-white">Our Vision</h2>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              To become the benchmark technology partner for local commerce digital transformation, known for uncompromised software quality, transparent B2B delivery, and industry-leading software development education.
            </p>
          </div>
        </div>

        {/* What We Do: Dual Pillar Structure */}
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-brand-border">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white">Our Two Core Pillars</h2>
            <p className="text-slate-300 text-xs mt-1">Bridging enterprise software solutions with real-world technical education.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 rounded-2xl bg-[#03050D] border border-brand-border space-y-4">
              <span className="text-xs font-bold text-brand-cyan uppercase tracking-wider">Pillar 01 • Products & Engineering</span>
              <h3 className="font-heading font-bold text-xl text-white">In-House SaaS Platforms</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                We design and maintain production-grade software applications solving specific vertical problems:
              </p>
              <ul className="space-y-2 text-xs text-slate-200">
                <li className="flex items-center gap-2">
                  <Dumbbell className="w-4 h-4 text-purple-400" />
                  <strong>Gym Management:</strong> Biometrics, memberships, renewals & fees.
                </li>
                <li className="flex items-center gap-2">
                  <Scissors className="w-4 h-4 text-cyan-400" />
                  <strong>Salon Queue Management:</strong> QR waitlists, WhatsApp alerts & stylist tracking.
                </li>
                <li className="flex items-center gap-2">
                  <Calculator className="w-4 h-4 text-emerald-400" />
                  <strong>Small Retail Accounting:</strong> Fast barcode POS, inventory & GST invoices.
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-[#03050D] border border-brand-border space-y-4">
              <span className="text-xs font-bold text-brand-accent uppercase tracking-wider">Pillar 02 • Education & Mentorship</span>
              <h3 className="font-heading font-bold text-xl text-white">Software Development Academy</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                We empower learners with direct industry skills taught by senior developers who write code daily:
              </p>
              <ul className="space-y-2 text-xs text-slate-200">
                <li className="flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-brand-primary" />
                  <strong>MERN Stack Development:</strong> React, Node.js, Express, MongoDB & cloud.
                </li>
                <li className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-amber-400" />
                  <strong>Python Development:</strong> FastAPI, Django, PostgreSQL & automation scripts.
                </li>
                <li className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-brand-cyan" />
                  <strong>Hands-on Labs:</strong> 100% practical coding, live capstones & portfolio mentorship.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-heading font-bold text-3xl text-white">Core Principles & Engineering Values</h2>
            <p className="text-slate-300 text-xs mt-2">The benchmarks that guide every codebase we ship and student we mentor.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((v, i) => {
              const Icon = v.icon;
              return (
                <div key={i} className="p-6 rounded-2xl bg-[#0E1430] border border-brand-border hover:border-brand-primary/40 transition-all">
                  <div className="w-10 h-10 rounded-xl bg-brand-primary/15 text-brand-cyan flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-base text-white mb-2">{v.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center py-12 border-t border-brand-border/60">
          <h3 className="font-heading font-bold text-2xl sm:text-3xl text-white mb-4">
            Partner with ThinkinIT Technologies Today
          </h3>
          <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto mb-8">
            Whether you are looking to automate your business operations with our software or acquire software development skills through our training, we are here to help.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onOpenDemo}
              className="px-8 py-3.5 bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-cyan text-white text-xs font-bold rounded-xl shadow-glow-primary hover:opacity-90 transition-all"
            >
              Request a Free Consultation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
