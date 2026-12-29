import React, { useState } from 'react';
import { 
  Code2, 
  Terminal, 
  CheckCircle2, 
  Laptop, 
  BookOpen, 
  Award, 
  Sparkles, 
  ArrowRight, 
  Calendar, 
  Clock, 
  Users, 
  Layers, 
  Check, 
  HelpCircle, 
  ChevronDown, 
  ShieldCheck,
  Send
} from 'lucide-react';

interface TrainingProps {
  onOpenDemo: (topic?: string) => void;
}

export const Training: React.FC<TrainingProps> = ({ onOpenDemo }) => {
  const [activeTrack, setActiveTrack] = useState<'mern' | 'python'>('mern');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [enrollForm, setEnrollForm] = useState({
    name: '',
    email: '',
    phone: '',
    track: 'MERN Stack Development Track',
    experience: 'Beginner',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setEnrollForm({
        name: '',
        email: '',
        phone: '',
        track: 'MERN Stack Development Track',
        experience: 'Beginner',
        message: ''
      });
    }, 4000);
  };

  const tracks = [
    {
      id: 'mern',
      title: 'MERN Stack Fullstack Development',
      badge: 'Full-Stack JavaScript / TypeScript',
      duration: '12 Weeks (Comprehensive) / 6 Weeks (Fast-Track)',
      format: 'Hands-On Labs + Live SaaS Capstone Project',
      summary: 'Master fullstack software engineering using the industry-standard MERN stack. Learn modern React, Node.js APIs, MongoDB schemas, state management, and real-world production deployment.',
      highlights: [
        'Modern ES6+ JavaScript, TypeScript & DOM fundamentals',
        'Component architecture with React 18, Hooks & Tailwind CSS',
        'Backend RESTful microservices with Node.js & Express',
        'Database design, indexing & querying with MongoDB & Mongoose',
        'JWT OAuth authentication, middleware & security best practices',
        'Live Capstone: Build, test, and deploy a multi-tenant SaaS application'
      ],
      syllabus: [
        { week: 'Module 1', title: 'Modern JavaScript & TypeScript Architecture', topics: 'ES6+, Async/Await, Scope, Modules, TypeScript Interfaces & Type Safety' },
        { week: 'Module 2', title: 'React Frontend Engineering', topics: 'Component Lifecycle, State Management, Custom Hooks, Routing, Tailwind CSS' },
        { week: 'Module 3', title: 'Backend APIs with Node.js & Express', topics: 'HTTP Standards, REST Routing, Controllers, Middlewares, Error Handling' },
        { week: 'Module 4', title: 'Database Modeling with MongoDB', topics: 'NoSQL Schema Design, CRUD Operations, Aggregations, Atlas Cloud' },
        { week: 'Module 5', title: 'Authentication, Security & File Uploads', topics: 'JWT Tokens, Password Hashing, CORS, Cloud Storage Integrations' },
        { week: 'Module 6', title: 'Capstone Project & Cloud Deployment', topics: 'End-to-End SaaS Rebuild, Docker basics, CI/CD, Production Hosting & Domain Mapping' },
      ]
    },
    {
      id: 'python',
      title: 'Python Development & Backend Engineering',
      badge: 'Python 3 / FastAPI / Django',
      duration: '10 Weeks (Comprehensive) / 5 Weeks (Fast-Track)',
      format: 'Practical Problem Solving + Production APIs',
      summary: 'From fundamental syntax to scalable web backends, automated scripting, and database manipulation. Learn Python directly from experienced practitioners building enterprise tools.',
      highlights: [
        'Core Python syntax, Object-Oriented Programming (OOP) & Data Structures',
        'High-performance backend API development using FastAPI and Django',
        'Relational database design and queries with PostgreSQL & SQLAlchemy',
        'Web scraping, automated tasks, background jobs & file processing',
        'Unit testing, virtual environments, packaging & clean code architecture',
        'Portfolio Project: Build a real-time data automation and booking engine'
      ],
      syllabus: [
        { week: 'Module 1', title: 'Python Core & Object-Oriented Design', topics: 'Variables, Data Types, Control Flow, Functions, Classes, OOP Principles' },
        { week: 'Module 2', title: 'Advanced Python & Scripting Automation', topics: 'File I/O, Error Handling, Decorators, Generators, Web Scraping (BeautifulSoup)' },
        { week: 'Module 3', title: 'Relational Databases & SQL', topics: 'PostgreSQL, Table Design, Complex Queries, Transactions, SQLAlchemy ORM' },
        { week: 'Module 4', title: 'Modern API Development with FastAPI', topics: 'Pydantic Models, Async Handlers, Dependency Injection, Swagger Documentation' },
        { week: 'Module 5', title: 'Enterprise Web Applications with Django', topics: 'MTV Architecture, Django ORM, Admin Interface, Form Handling, Auth' },
        { week: 'Module 6', title: 'Project Capstone & Production Readiness', topics: 'API Security, Background Task Processing, Docker Containerization & Deployment' },
      ]
    }
  ];

  const currentTrack = tracks.find(t => t.id === activeTrack) || tracks[0];

  const faqs = [
    {
      q: "Who are these courses designed for?",
      a: "Our courses are structured for absolute beginners, computer science students, and working professionals looking to transition into high-paying full-stack software development roles."
    },
    {
      q: "What makes ThinkinIT training different from video tutorials?",
      a: "Unlike passive video lectures, you work in small batches directly with senior engineers building real production software. You receive daily code reviews, architecture guidance, and practical debugging sessions."
    },
    {
      q: "Do students build real-world portfolio projects?",
      a: "Yes. Every student builds and deploys a fully functional SaaS application (e.g. Booking Portal, Inventory POS, or Queue Tracker) hosted on a live cloud domain."
    },
    {
      q: "Are the courses available both online and offline?",
      a: "We offer interactive live online sessions as well as in-person classroom bootcamps at our training facility."
    }
  ];

  return (
    <div className="pt-36 sm:pt-44 pb-24 bg-[#060919] min-h-screen text-slate-100">
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <span className="px-4 py-1.5 rounded-full bg-brand-primary/20 text-brand-cyan border border-brand-primary/30 text-xs font-bold uppercase tracking-wider">
          Software Development Education
        </span>
        <h1 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white mt-5 mb-5">
          Practical Coding Tracks Built for <span className="gradient-text">Real Engineers</span>
        </h1>
        <p className="text-slate-300 text-sm sm:text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
          Learn directly from senior software architects at ThinkinIT Technologies. Hands-on coding, live SaaS project building, code reviews, and production deployment mentorship.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Track Selector Tabs */}
        <div className="flex items-center justify-center gap-3 max-w-md mx-auto p-1.5 bg-[#0E1430] border border-brand-border rounded-2xl">
          <button
            onClick={() => setActiveTrack('mern')}
            className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
              activeTrack === 'mern'
                ? 'bg-gradient-to-r from-brand-primary to-brand-secondary text-white shadow-glow-primary'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Code2 className="w-4 h-4" />
            <span>MERN Stack Track</span>
          </button>

          <button
            onClick={() => setActiveTrack('python')}
            className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
              activeTrack === 'python'
                ? 'bg-gradient-to-r from-brand-cyan to-brand-primary text-black font-extrabold shadow-lg'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Terminal className="w-4 h-4" />
            <span>Python Track</span>
          </button>
        </div>

        {/* Selected Track Deep Dive Showcase */}
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-brand-border relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Overview & Key Highlights (2 Cols) */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3 py-1 rounded-md bg-brand-primary/20 text-brand-cyan text-xs font-mono font-bold">
                  {currentTrack.badge}
                </span>
                <span className="px-3 py-1 rounded-md bg-[#03050D] text-slate-300 text-xs border border-brand-border">
                  {currentTrack.duration}
                </span>
              </div>

              <h2 className="font-heading font-bold text-2xl sm:text-4xl text-white">
                {currentTrack.title}
              </h2>

              <p className="text-slate-300 text-sm leading-relaxed">
                {currentTrack.summary}
              </p>

              <div className="space-y-3 pt-2">
                <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-slate-400">
                  What You Will Master & Build:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentTrack.highlights.map((hl, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-brand-accent flex-shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Module-by-Module Syllabus */}
              <div className="pt-6 space-y-3">
                <h4 className="font-heading font-bold text-sm text-white">Curriculum Roadmap</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentTrack.syllabus.map((mod, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-[#03050D] border border-brand-border/70 space-y-1">
                      <span className="text-[10px] font-mono text-brand-cyan font-bold block">{mod.week}</span>
                      <h5 className="font-bold text-xs text-white">{mod.title}</h5>
                      <p className="text-[11px] text-slate-400 leading-relaxed">{mod.topics}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Application & Enrollment Card (1 Col) */}
            <div className="bg-[#03050D] p-6 sm:p-8 rounded-2xl border border-brand-border flex flex-col justify-between space-y-6">
              <div>
                <span className="text-xs font-bold text-brand-accent uppercase tracking-wider block mb-2">
                  Admissions Open
                </span>
                <h3 className="font-heading font-bold text-xl text-white mb-2">
                  Enroll or Inquire for Upcoming Batch
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-6">
                  Limited seats per cohort to guarantee direct code reviews and individual mentoring.
                </p>

                <div className="space-y-3 border-y border-brand-border/60 py-4 mb-6 text-xs text-slate-300">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Batch Size:</span>
                    <span className="font-semibold text-white">Max 15 Students</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Mentorship:</span>
                    <span className="font-semibold text-brand-cyan">1-on-1 Code Reviews</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Certificate:</span>
                    <span className="font-semibold text-brand-accent">Course Completion</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Placement Support:</span>
                    <span className="font-semibold text-white">Resume & Portfolio Prep</span>
                  </div>
                </div>
              </div>

              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <div>
                    <input
                      type="text"
                      required
                      placeholder="Your Full Name"
                      value={enrollForm.name}
                      onChange={(e) => setEnrollForm({ ...enrollForm, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#0E1430] border border-brand-border rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-primary"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      required
                      placeholder="Email Address"
                      value={enrollForm.email}
                      onChange={(e) => setEnrollForm({ ...enrollForm, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#0E1430] border border-brand-border rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-primary"
                    />
                  </div>
                  <div>
                    <input
                      type="tel"
                      required
                      placeholder="Phone / WhatsApp Number"
                      value={enrollForm.phone}
                      onChange={(e) => setEnrollForm({ ...enrollForm, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#0E1430] border border-brand-border rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-primary"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-cyan text-white text-xs font-bold rounded-xl shadow-glow-primary hover:opacity-90 transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Apply for Batch / Request Syllabus</span>
                  </button>
                </form>
              ) : (
                <div className="py-6 text-center space-y-2">
                  <CheckCircle2 className="w-10 h-10 text-brand-accent mx-auto" />
                  <h4 className="font-bold text-sm text-white">Application Received!</h4>
                  <p className="text-[11px] text-slate-400">Our academic advisor will reach out to you via WhatsApp / Email with full syllabus details.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 4 Pillars of Training Methodology */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white">Our Educational Methodology</h2>
            <p className="text-slate-300 text-xs mt-2">How we transform beginners into competent full-stack developers.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-[#0E1430] border border-brand-border space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand-primary/20 text-brand-primary flex items-center justify-center">
                <Laptop className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-white">100% Practical Labs</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                No rote memorization. Write code from day one in modern IDEs with Git and real-world tools.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0E1430] border border-brand-border space-y-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-white">Senior Code Reviews</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Receive line-by-line feedback on architecture, efficiency, security, and clean code conventions.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0E1430] border border-brand-border space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-white">Live SaaS Capstones</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Graduate with production apps live on GitHub and custom domains to showcase to recruiters.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0E1430] border border-brand-border space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-white">Career Guidance</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Resume enhancement, technical mock interviews, and direct networking opportunities.
              </p>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="max-w-4xl mx-auto pt-8">
          <div className="text-center mb-10">
            <h3 className="font-heading font-bold text-2xl text-white">Frequently Asked Questions</h3>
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
