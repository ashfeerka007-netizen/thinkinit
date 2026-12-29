import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  MessageSquare, 
  Send, 
  CheckCircle2, 
  Clock, 
  Dumbbell, 
  Scissors, 
  Calculator, 
  Code2, 
  Terminal,
  ShieldCheck 
} from 'lucide-react';

export const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General B2B Inquiry',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', email: '', phone: '', subject: 'General B2B Inquiry', message: '' });
    }, 4000);
  };

  return (
    <div className="pt-36 sm:pt-44 pb-24 bg-[#060919] min-h-screen text-slate-100">
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <span className="px-4 py-1.5 rounded-full bg-brand-primary/20 text-brand-cyan border border-brand-primary/30 text-xs font-bold uppercase tracking-wider">
          Get in Touch
        </span>
        <h1 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white mt-5 mb-5">
          Let’s Build Something <span className="gradient-text">Exceptional</span>
        </h1>
        <p className="text-slate-300 text-sm sm:text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
          Have questions about our Gym Management, Salon Queue, or Retail Accounting software? Looking for MERN / Python training or custom software consulting? We’d love to connect.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact & Inquiry Form */}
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
                    placeholder="Arun Kumar"
                    className="w-full px-4 py-3 bg-[#03050D] border border-brand-border rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-primary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Your Email *</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="arun@business.com"
                    className="w-full px-4 py-3 bg-[#03050D] border border-brand-border rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Phone / WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3 bg-[#03050D] border border-brand-border rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-primary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Topic / Area of Interest</label>
                  <select
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full px-4 py-3 bg-[#03050D] border border-brand-border rounded-xl text-xs text-white focus:outline-none focus:border-brand-primary"
                  >
                    <option value="General B2B Inquiry">General B2B Inquiry</option>
                    <option value="Gym Management Software Demo">Gym Management Software Demo</option>
                    <option value="Salon Queue System Demo">Salon Queue System Demo</option>
                    <option value="Retail Accounting Solution Demo">Retail Accounting Solution Demo</option>
                    <option value="MERN Stack Training Admission">MERN Stack Training Admission</option>
                    <option value="Python Training Admission">Python Training Admission</option>
                    <option value="Custom Software Development Project">Custom Software Development Project</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Your Message / Requirements *</label>
                <textarea
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us about your business setup, software requirements, or training goals..."
                  className="w-full px-4 py-3 bg-[#03050D] border border-brand-border rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-primary resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-cyan text-white text-xs font-bold rounded-xl shadow-glow-primary hover:opacity-90 transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Send Direct Inquiry</span>
              </button>
            </form>
          ) : (
            <div className="py-12 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-brand-accent mx-auto" />
              <h3 className="font-heading font-bold text-2xl text-white">Inquiry Received!</h3>
              <p className="text-xs text-slate-300">Thank you! Our engineering team will respond within 2 to 4 business hours.</p>
            </div>
          )}
        </div>

        {/* Direct Contact Info & Direct Connect */}
        <div className="space-y-8">
          <div className="glass-panel p-8 rounded-3xl border border-brand-border space-y-6">
            <h3 className="font-heading font-bold text-xl text-white">ThinkinIT Technologies</h3>

            <div className="space-y-4 text-xs text-slate-300">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-primary flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">ThinkinIT Technologies</strong>
                  <span>Software Development & Training Center, India</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-cyan flex-shrink-0" />
                <span>contact@thinkinit.in</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-accent flex-shrink-0" />
                <span>+91 94000 00000 / Business Inquiries</span>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-amber-400 flex-shrink-0" />
                <span>Mon – Sat: 9:00 AM – 7:00 PM IST</span>
              </div>
            </div>

            {/* Direct Connect Shortcuts */}
            <div className="pt-4 border-t border-brand-border flex items-center gap-3">
              <a
                href="https://wa.me/919400000000"
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-3 px-4 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-xs font-bold flex items-center justify-center gap-2 hover:bg-emerald-500 hover:text-white transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Live Chat</span>
              </a>
            </div>
          </div>

          {/* Quick Category Badges */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-[#0E1430] border border-brand-border space-y-1">
              <span className="text-[10px] font-bold text-brand-cyan uppercase">Software Products</span>
              <p className="text-xs text-white font-bold">Gym, Salon, Retail POS</p>
              <p className="text-[11px] text-slate-400">Live demos within 24 hours</p>
            </div>

            <div className="p-4 rounded-2xl bg-[#0E1430] border border-brand-border space-y-1">
              <span className="text-[10px] font-bold text-brand-accent uppercase">Tech Training</span>
              <p className="text-xs text-white font-bold">MERN & Python Tracks</p>
              <p className="text-[11px] text-slate-400">Batches starting every month</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
