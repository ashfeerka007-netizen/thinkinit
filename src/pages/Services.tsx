import React from 'react';
import { Link } from 'react-router-dom';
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
  ArrowRight,
  BookOpen 
} from 'lucide-react';

interface ServicesProps {
  onOpenDemo: (topic?: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onOpenDemo }) => {
  const services = [
    {
      title: 'Custom Software Development',
      icon: Code2,
      desc: 'Bespoke web applications, high-throughput microservice backends, and enterprise management systems built from scratch to match your specific business logic.',
      tech: ['React', 'Node.js', 'PostgreSQL', 'TypeScript', 'MongoDB'],
      features: ['Clean Architecture & Modularity', 'REST & GraphQL APIs', 'Automated CI/CD Pipelines', 'Comprehensive Test Coverage']
    },
    {
      title: 'Web Application Development',
      icon: Globe,
      desc: 'Ultra-fast, responsive web platforms optimized for sub-second page loads, SEO indexation, and responsive mobile/tablet compatibility.',
      tech: ['React.js', 'Next.js', 'Tailwind CSS', 'Vite', 'TypeScript'],
      features: ['Single Page Applications (SPA)', 'Progressive Web Apps (PWA)', 'SEO & Metadata Optimization', 'Cross-Browser Perfection']
    },
    {
      title: 'Mobile App Development',
      icon: Smartphone,
      desc: 'High-performance cross-platform mobile applications with native device hardware access, biometric login, offline sync, and push notifications.',
      tech: ['React Native', 'Flutter', 'Firebase', 'REST APIs'],
      features: ['Cross-Platform Deployments', 'Biometric Authentication', 'Geofencing & Device GPS', 'In-App Alerts & Push Campaigns']
    },
    {
      title: 'Business Automation & Integration',
      icon: Cpu,
      desc: 'Automate manual back-office tasks including WhatsApp/SMS notifications, thermal barcode billing, payment gateway splits, and inventory tracking.',
      tech: ['WhatsApp API', 'Razorpay / Stripe', 'Hardware SDKs', 'Webhooks'],
      features: ['Automated Billing Triggers', 'Multi-Branch Inventory Sync', 'Third-Party Webhook Connectors', 'Real-time SMS Position Alerts']
    },
    {
      title: 'Cloud Infrastructure & DevOps',
      icon: Cloud,
      desc: 'Scalable cloud server setup, Docker containerization, PostgreSQL database optimization, and high-availability backup configurations.',
      tech: ['AWS', 'Docker', 'Linux', 'PostgreSQL', 'Nginx'],
      features: ['Containerized Workloads', 'Zero-Downtime Updates', 'Automated Daily Database Backups', 'SOC2 Cloud Security Rules']
    },
    {
      title: 'Technical Consulting & Maintenance',
      icon: Wrench,
      desc: 'Proactive server health monitoring, security audits, software refactoring, and guaranteed SLA response times for mission-critical software.',
      tech: ['24/7 Monitoring', 'SLA Response', 'Security Patches', 'Bug Hotfixes'],
      features: ['99.95% System Uptime SLA', 'Dedicated Lead Developer', 'Monthly Dependency Upgrades', 'Direct WhatsApp Tech Support']
    },
  ];

  return (
    <div className="pt-36 sm:pt-44 pb-24 bg-[#060919] min-h-screen text-slate-100">
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <span className="px-4 py-1.5 rounded-full bg-brand-primary/20 text-brand-cyan border border-brand-primary/30 text-xs font-bold uppercase tracking-wider">
          Capabilities & Solutions
        </span>
        <h1 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white mt-5 mb-5">
          Software Engineering <span className="gradient-text">Services</span>
        </h1>
        <p className="text-slate-300 text-sm sm:text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
          From tailored web and mobile applications to automation tools and cloud infrastructure, our senior engineers turn complex business requirements into high-performance software.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div
                key={idx}
                className="glass-panel glass-panel-hover p-8 rounded-3xl border border-brand-border flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-brand-primary/20 text-brand-cyan flex items-center justify-center border border-brand-primary/30 mb-6">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="font-heading font-bold text-xl text-white mb-2">{s.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed mb-6">{s.desc}</p>

                  <div className="space-y-2 mb-6">
                    {s.features.map((f, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-200">
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand-accent flex-shrink-0" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-brand-border/60 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1">
                    {s.tech.slice(0, 3).map((t, i) => (
                      <span key={i} className="px-2 py-0.5 rounded bg-[#03050D] border border-brand-border text-[10px] text-slate-400 font-mono">
                        {t}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => onOpenDemo(s.title)}
                    className="text-xs font-bold text-brand-cyan hover:text-white flex items-center gap-1"
                  >
                    <span>Discuss Project</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Education Callout Strip */}
        <div className="glass-panel p-8 rounded-3xl border border-brand-border flex flex-col md:flex-row items-center justify-between gap-6 bg-gradient-to-r from-[#0E1430] to-[#080D26]">
          <div className="flex items-center gap-4">
            <div className="p-3.5 rounded-2xl bg-brand-accent/20 text-brand-accent">
              <BookOpen className="w-8 h-8" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-lg text-white">Looking for Software Development Training?</h3>
              <p className="text-xs text-slate-300 mt-0.5">Explore our hands-on MERN Stack and Python coding tracks taught by senior engineers.</p>
            </div>
          </div>
          <Link
            to="/training"
            className="px-6 py-3 bg-gradient-to-r from-brand-primary to-brand-cyan text-white text-xs font-bold rounded-xl shadow-glow-primary hover:scale-105 transition-transform flex items-center gap-2 whitespace-nowrap"
          >
            <span>Explore Training Tracks</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
