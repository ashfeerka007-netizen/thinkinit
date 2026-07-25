import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  MessageSquare, 
  Send, 
  CheckCircle2, 
  Linkedin, 
  Github, 
  Clock, 
  Globe, 
  Building2 
} from 'lucide-react';

export const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', email: '', subject: 'General Inquiry', message: '' });
    }, 4000);
  };

  return (
    <div className="pt-24 pb-20 bg-brand-dark min-h-screen">
      {/* Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <span className="px-3 py-1 rounded-full bg-brand-primary/20 text-brand-primary border border-brand-primary/30 text-xs font-bold uppercase tracking-wider">
          Contact Engineering Team
        </span>
        <h1 className="font-heading font-extrabold text-4xl sm:text-6xl text-white mt-4 mb-4">
          Let’s Build Something Exceptional
        </h1>
        <p className="text-slate-300 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
          Have questions about our hyperlocal marketplace platform, custom SaaS development, or white-label applications? We’d love to connect.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Form */}
        <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-brand-border space-y-6">
          <h2 className="font-heading font-bold text-2xl text-white">Send Us a Direct Message</h2>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Alex Mercer"
                    className="w-full px-4 py-3 bg-brand-dark/80 border border-brand-border rounded-xl text-xs text-white focus:outline-none focus:border-brand-primary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Your Email *</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="alex@company.com"
                    className="w-full px-4 py-3 bg-brand-dark/80 border border-brand-border rounded-xl text-xs text-white focus:outline-none focus:border-brand-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Subject</label>
                <select
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full px-4 py-3 bg-brand-dark/80 border border-brand-border rounded-xl text-xs text-white focus:outline-none focus:border-brand-primary"
                >
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Hyperlocal Marketplace Demo">Hyperlocal Marketplace Demo</option>
                  <option value="White Label Partnership">White Label Partnership</option>
                  <option value="Custom Engineering Project">Custom Engineering Project</option>
                  <option value="Grant / Incubator Evaluation">Grant / Incubator Evaluation</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Your Message *</label>
                <textarea
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us about your business goals or software requirements..."
                  className="w-full px-4 py-3 bg-brand-dark/80 border border-brand-border rounded-xl text-xs text-white focus:outline-none focus:border-brand-primary resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent text-white text-xs font-bold rounded-xl shadow-glow-primary hover:opacity-90 transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Send Direct Message</span>
              </button>
            </form>
          ) : (
            <div className="py-12 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-brand-accent mx-auto" />
              <h3 className="font-heading font-bold text-2xl text-white">Message Sent Successfully!</h3>
              <p className="text-xs text-slate-300">Thank you! Our engineering team will respond within 4 business hours.</p>
            </div>
          )}
        </div>

        {/* Office Info & Map Simulation */}
        <div className="space-y-8">
          <div className="glass-panel p-8 rounded-3xl border border-brand-border space-y-6">
            <h3 className="font-heading font-bold text-xl text-white">Corporate Headquarters</h3>

            <div className="space-y-4 text-xs text-slate-300">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-primary flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">ThinkinIT Technologies HQ</strong>
                  <span>Technology Innovation Hub, Sector 5, Software City</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-accent flex-shrink-0" />
                <span>contact@thinkinit.tech / support@thinkinit.tech</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-highlight flex-shrink-0" />
                <span>+1 (555) 019-2834 / +1 (800) THINK-IT</span>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-sky-400 flex-shrink-0" />
                <span>Mon – Fri: 9:00 AM – 7:00 PM EST (24/7 SLA Support)</span>
              </div>
            </div>

            {/* Direct Connect Shortcuts */}
            <div className="pt-4 border-t border-brand-border flex items-center gap-3">
              <a
                href="https://wa.me/15550192834"
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-3 px-4 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-xs font-bold flex items-center justify-center gap-2 hover:bg-emerald-500 hover:text-white transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Chat</span>
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl bg-brand-card border border-brand-border text-slate-300 hover:text-brand-primary"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>

              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl bg-brand-card border border-brand-border text-slate-300 hover:text-brand-accent"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Interactive Google Map Graphic Simulation */}
          <div className="h-64 rounded-3xl bg-brand-card border border-brand-border relative overflow-hidden flex items-center justify-center group">
            {/* Map Grid Pattern */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#6D5DF6_1px,transparent_1px)] [background-size:16px_16px]"></div>

            <div className="relative z-10 text-center space-y-2 p-4 bg-brand-dark/90 rounded-2xl border border-brand-border max-w-xs shadow-2xl">
              <div className="w-8 h-8 rounded-full bg-brand-primary text-white flex items-center justify-center mx-auto animate-bounce">
                <MapPin className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-xs text-white">ThinkinIT Innovation Center</h4>
              <p className="text-[10px] text-slate-400">Open for Client & Incubator Visits</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
