import React from 'react';
import { 
  Code2, 
  Globe, 
  Smartphone, 
  Cloud, 
  Palette, 
  Cpu, 
  Compass, 
  Wrench, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight 
} from 'lucide-react';

interface ServicesProps {
  onOpenDemo: () => void;
}

export const Services: React.FC<ServicesProps> = ({ onOpenDemo }) => {
  const services = [
    {
      title: 'Custom Software Development',
      icon: Code2,
      desc: 'Bespoke web applications, high-throughput microservice backends, and enterprise systems built from scratch to match your workflow.',
      tech: ['React', 'Node.js', 'PostgreSQL', 'TypeScript'],
      features: ['Clean Code Architecture', 'REST & GraphQL APIs', 'Automated CI/CD Pipelines', 'Comprehensive Unit Testing']
    },
    {
      title: 'Web Application Development',
      icon: Globe,
      desc: 'Ultra-fast, responsive web platforms optimized for Google Lighthouse scores 95+, SEO indexation, and flawless cross-browser compatibility.',
      tech: ['Next.js', 'Vite', 'Tailwind CSS', 'Framer Motion'],
      features: ['Server-Side Rendering (SSR)', 'Single Page Applications (SPA)', 'SEO & Schema Markup', 'Progressive Web App (PWA)']
    },
    {
      title: 'Mobile App Development',
      icon: Smartphone,
      desc: 'High-performance cross-platform iOS and Android applications with native device hardware access, offline sync, and push notifications.',
      tech: ['Flutter', 'React Native', 'Firebase', 'iOS / Android'],
      features: ['Single Codebase Deploy', 'Biometric Authentication', 'Geofencing & GPS Tracking', 'In-App Subscriptions']
    },
    {
      title: 'Cloud & DevOps Solutions',
      icon: Cloud,
      desc: 'Scalable cloud infrastructure design, Docker containerization, Kubernetes orchestrations, and multi-region failover configurations.',
      tech: ['AWS', 'Docker', 'PostgreSQL', 'Nginx'],
      features: ['Infrastructure as Code', 'Zero-Downtime Deployments', 'Automated Database Backups', 'SOC2 Cloud Security']
    },
    {
      title: 'UI/UX Design Systems',
      icon: Palette,
      desc: 'World-class SaaS visual interfaces, interactive wireframes, and reusable component libraries following Stripe, Vercel, and Linear aesthetics.',
      tech: ['Figma', 'Tailwind Design System', 'Micro-Animations'],
      features: ['Whitespace & Typography', 'Design System Tokens', 'User Flow Prototypes', 'Accessibility (WCAG 2.1)']
    },
    {
      title: 'AI & Machine Learning Integration',
      icon: Cpu,
      desc: 'Supercharge your existing platform with AI chatbots, automated document processing, vector embeddings, and predictive analytics models.',
      tech: ['OpenAI API', 'Python', 'Vector DBs', 'Machine Learning'],
      features: ['LLM Chatbots', 'Predictive Inventory Forecasting', 'Automated Content Tagging', 'Sentiment Analytics']
    },
    {
      title: 'Technical Consulting & Audit',
      icon: Compass,
      desc: 'Strategic technology advisory, legacy codebase refactoring, security vulnerability audits, and database query optimization.',
      tech: ['Architecture Reviews', 'Security Audits', 'Performance Tuning'],
      features: ['Database Index Tuning', 'API Bottleneck Identification', 'Codebase Refactoring', 'Scalability Roadmap']
    },
    {
      title: '24/7 Managed Maintenance',
      icon: Wrench,
      desc: 'Proactive server monitoring, automated security patching, bug fixes, and guaranteed SLA response times for mission-critical software.',
      tech: ['Uptime Monitoring', 'SLA Response', 'DevOps Support'],
      features: ['99.95% Uptime SLA', 'Immediate Hotfix Patrol', 'Monthly Dependency Updates', 'Dedicated Tech Lead']
    },
  ];

  return (
    <div className="pt-24 pb-20 bg-brand-dark min-h-screen">
      {/* Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <span className="px-3 py-1 rounded-full bg-brand-primary/20 text-brand-primary border border-brand-primary/30 text-xs font-bold uppercase tracking-wider">
          Engineering & Consulting
        </span>
        <h1 className="font-heading font-extrabold text-4xl sm:text-6xl text-white mt-4 mb-4">
          World-Class Engineering Services
        </h1>
        <p className="text-slate-300 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
          From custom SaaS product builds to cloud architecture and AI integrations, our senior software engineers turn complex challenges into scalable software assets.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div
                key={idx}
                className="glass-panel glass-panel-hover p-8 rounded-3xl border border-brand-border flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-brand-primary/20 text-brand-primary flex items-center justify-center border border-brand-primary/30 mb-6">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="font-heading font-bold text-xl text-white mb-2">{s.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed mb-6">{s.desc}</p>

                  <div className="space-y-2 mb-6">
                    {s.features.map((f, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-200">
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand-accent" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-brand-border/60 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {s.tech.map((t, i) => (
                      <span key={i} className="px-2 py-0.5 rounded bg-brand-dark border border-brand-border text-[10px] text-slate-400 font-mono">
                        {t}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={onOpenDemo}
                    className="text-xs font-bold text-brand-primary hover:text-white flex items-center gap-1"
                  >
                    <span>Discuss Project</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
