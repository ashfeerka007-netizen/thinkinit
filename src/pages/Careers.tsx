import React, { useState } from 'react';
import { 
  Briefcase, 
  MapPin, 
  Clock, 
  DollarSign, 
  Sparkles, 
  CheckCircle2, 
  Send, 
  X, 
  Laptop, 
  HeartHandshake, 
  Zap, 
  GraduationCap 
} from 'lucide-react';

export const Careers: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedJob, setSelectedJob] = useState<any | null>(null);
  const [isApplied, setIsApplied] = useState(false);

  const perks = [
    { title: 'Remote-First Flexibility', desc: 'Work from anywhere with flexible operating hours and asynchronous workflows.', icon: Laptop },
    { title: 'Competitive Equity & Salary', desc: 'Top 10% market compensation plus generous early-stage stock options.', icon: DollarSign },
    { title: 'Learning Stipend', desc: '$1,500 annual budget for courses, books, technical conferences & AI subscriptions.', icon: GraduationCap },
    { title: 'Health & Wellness', desc: 'Comprehensive medical insurance coverage for you and your family dependents.', icon: HeartHandshake },
  ];

  const jobs = [
    {
      id: '1',
      title: 'Senior Full Stack Engineer (React + Node.js)',
      department: 'Engineering',
      location: 'Remote / Hybrid',
      type: 'Full-Time',
      salary: '$90,000 - $130,000 + Equity',
      desc: 'Architect high-throughput REST APIs and sleek React SPAs for our hyperlocal marketplace and white-label SaaS platforms.',
      requirements: ['4+ years with React, Node.js & PostgreSQL', 'Experience with microservices & Docker', 'Strong UI/UX sensitivity']
    },
    {
      id: '2',
      title: 'Flutter Mobile Developer',
      department: 'Engineering',
      location: 'Remote',
      type: 'Full-Time',
      salary: '$80,000 - $115,000 + Equity',
      desc: 'Build cross-platform iOS & Android white-label mobile apps with smooth 60fps animations and offline sync capabilities.',
      requirements: ['3+ years in Flutter & Dart', 'Experience publishing to App Store & Google Play', 'Clean architecture (BLoC/Riverpod)']
    },
    {
      id: '3',
      title: 'AI / Machine Learning Engineer',
      department: 'AI & Data',
      location: 'Remote',
      type: 'Full-Time',
      salary: '$100,000 - $145,000 + Equity',
      desc: 'Develop predictive demand models, autonomous chatbot agents, and LLM vector RAG pipelines for small business tools.',
      requirements: ['Python, PyTorch / TensorFlow, OpenAI API', 'Vector databases (Pinecone / Pgvector)', 'Background in demand forecasting']
    },
    {
      id: '4',
      title: 'Senior UI/UX Product Designer',
      department: 'Design',
      location: 'Remote',
      type: 'Full-Time',
      salary: '$75,000 - $110,000 + Equity',
      desc: 'Craft Stripe/Linear quality design systems, wireframes, and interactive mobile prototypes for ThinkinIT SaaS products.',
      requirements: ['Figma design system mastery', 'Portfolio of modern SaaS web/mobile UIs', 'Micro-animation & prototyping skill']
    },
    {
      id: '5',
      title: 'Growth & Business Development Manager',
      department: 'Growth',
      location: 'Hybrid',
      type: 'Full-Time',
      salary: '$70,000 - $100,000 + Commission',
      desc: 'Lead strategic partnerships with local business associations, franchises, and enterprise clients seeking white-label apps.',
      requirements: ['3+ years B2B SaaS sales experience', 'Track record of closing $50k+ contracts', 'Exceptional demo presentation skill']
    },
  ];

  const categories = ['All', 'Engineering', 'AI & Data', 'Design', 'Growth'];

  const filteredJobs = selectedCategory === 'All' 
    ? jobs 
    : jobs.filter(j => j.department === selectedCategory);

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsApplied(true);
    setTimeout(() => {
      setIsApplied(false);
      setSelectedJob(null);
    }, 2500);
  };

  return (
    <div className="pt-24 pb-20 bg-brand-dark min-h-screen">
      {/* Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <span className="px-3 py-1 rounded-full bg-brand-accent/20 text-brand-accent border border-brand-accent/30 text-xs font-bold uppercase tracking-wider">
          Join ThinkinIT Technologies
        </span>
        <h1 className="font-heading font-extrabold text-4xl sm:text-6xl text-white mt-4 mb-4">
          Build the Future of Digital Commerce
        </h1>
        <p className="text-slate-300 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
          We are looking for passionate engineers, designers, and innovators to help build enterprise software for millions of local businesses.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Perks & Benefits */}
        <div>
          <h2 className="font-heading font-bold text-2xl text-white text-center mb-10">Why Work With Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {perks.map((p, idx) => {
              const Icon = p.icon;
              return (
                <div key={idx} className="p-6 rounded-2xl bg-brand-card border border-brand-border space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-primary/20 text-brand-primary flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-sm text-white">{p.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Open Positions */}
        <div>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <h2 className="font-heading font-bold text-2xl text-white">Open Roles ({jobs.length})</h2>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                    selectedCategory === cat
                      ? 'bg-brand-primary text-white'
                      : 'bg-brand-card text-slate-400 hover:text-white border border-brand-border'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {filteredJobs.map((job) => (
              <div
                key={job.id}
                className="p-6 rounded-2xl bg-brand-card border border-brand-border hover:border-brand-primary/50 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded bg-brand-primary/20 text-brand-primary text-[10px] font-bold">
                      {job.department}
                    </span>
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-brand-accent" /> {job.location}
                    </span>
                  </div>
                  <h3 className="font-heading font-bold text-lg text-white">{job.title}</h3>
                  <p className="text-xs text-slate-300 max-w-2xl">{job.desc}</p>
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 flex-shrink-0">
                  <div className="text-xs text-right hidden sm:block">
                    <span className="text-brand-accent font-bold font-mono block">{job.salary}</span>
                    <span className="text-slate-400 text-[10px]">{job.type}</span>
                  </div>

                  <button
                    onClick={() => setSelectedJob(job)}
                    className="px-5 py-2.5 bg-brand-primary hover:bg-brand-secondary text-white text-xs font-bold rounded-xl transition-colors flex items-center gap-1.5"
                  >
                    <span>Apply Now</span>
                    <Briefcase className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Application Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-dark/80 backdrop-blur-md">
          <div className="relative w-full max-w-lg bg-brand-card border border-brand-border rounded-3xl p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between border-b border-brand-border pb-4 mb-6">
              <div>
                <h3 className="font-heading font-bold text-lg text-white">Apply for {selectedJob.title}</h3>
                <p className="text-xs text-slate-400">{selectedJob.department} • {selectedJob.location}</p>
              </div>
              <button
                onClick={() => setSelectedJob(null)}
                className="p-1 text-slate-400 hover:text-white rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {!isApplied ? (
              <form onSubmit={handleApplySubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Jane Doe"
                    className="w-full px-4 py-3 bg-brand-dark border border-brand-border rounded-xl text-white focus:outline-none focus:border-brand-primary"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="jane@example.com"
                    className="w-full px-4 py-3 bg-brand-dark border border-brand-border rounded-xl text-white focus:outline-none focus:border-brand-primary"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">LinkedIn / Portfolio URL *</label>
                  <input
                    type="url"
                    required
                    placeholder="https://linkedin.com/in/janedoe"
                    className="w-full px-4 py-3 bg-brand-dark border border-brand-border rounded-xl text-white focus:outline-none focus:border-brand-primary"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Why do you want to join ThinkinIT?</label>
                  <textarea
                    rows={3}
                    placeholder="Briefly state your key experience & motivation..."
                    className="w-full px-4 py-3 bg-brand-dark border border-brand-border rounded-xl text-white focus:outline-none focus:border-brand-primary resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-bold rounded-xl shadow-glow-primary hover:opacity-90 transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Application</span>
                </button>
              </form>
            ) : (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-brand-accent mx-auto" />
                <h4 className="font-heading font-bold text-xl text-white">Application Received!</h4>
                <p className="text-xs text-slate-300">Our engineering recruitment team will review your profile and contact you shortly.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
