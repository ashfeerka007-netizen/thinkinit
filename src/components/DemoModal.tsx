import React, { useState } from 'react';
import { X, CheckCircle2, Building, User, Mail, Phone, ChevronRight, Sparkles, Clock } from 'lucide-react';

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultIndustry?: string;
}

export const DemoModal: React.FC<DemoModalProps> = ({ isOpen, onClose, defaultIndustry = '' }) => {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [formData, setFormData] = useState({
    companyName: '',
    industry: defaultIndustry || 'Gym Management Software',
    businessSize: '1-10 Employees',
    fullName: '',
    email: '',
    phone: '',
    requirements: '',
    preferredTime: '10:00 AM IST',
  });

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1000);
  };

  const handleReset = () => {
    setStep(1);
    setIsSuccess(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#03050D]/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl bg-[#0E1430] border border-brand-border rounded-3xl shadow-2xl overflow-hidden">
        {/* Ambient background glows */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-brand-primary/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-brand-cyan/20 rounded-full blur-3xl pointer-events-none"></div>

        {/* Top Header */}
        <div className="relative px-6 py-5 bg-gradient-to-r from-[#060919] to-[#0E1430] border-b border-brand-border flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-primary/20 border border-brand-primary/40 flex items-center justify-center text-brand-cyan">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-lg text-white">Request a Consultation / Demo</h3>
              <p className="text-xs text-slate-400">Connect with our software architects & academic advisors</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {!isSuccess ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Stepper Indicator */}
              <div className="flex items-center justify-between mb-4 px-4">
                <div className={`flex items-center gap-2 ${step >= 1 ? 'text-brand-cyan' : 'text-slate-500'}`}>
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${step >= 1 ? 'bg-brand-primary text-white' : 'bg-brand-border'}`}>1</span>
                  <span className="text-xs font-medium hidden sm:inline">Requirement Area</span>
                </div>
                <div className={`h-0.5 flex-1 mx-3 ${step >= 2 ? 'bg-brand-primary' : 'bg-brand-border'}`}></div>
                <div className={`flex items-center gap-2 ${step >= 2 ? 'text-brand-cyan' : 'text-slate-500'}`}>
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${step >= 2 ? 'bg-brand-primary text-white' : 'bg-brand-border'}`}>2</span>
                  <span className="text-xs font-medium hidden sm:inline">Contact Details</span>
                </div>
              </div>

              {step === 1 && (
                <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
                      <Building className="w-3.5 h-3.5 text-brand-cyan" /> Organization / Name *
                    </label>
                    <input
                      type="text"
                      name="companyName"
                      required
                      value={formData.companyName}
                      onChange={handleChange}
                      placeholder="e.g. Apex Gym / Individual Applicant"
                      className="w-full px-4 py-3 bg-[#03050D] border border-brand-border rounded-xl text-sm text-white focus:outline-none focus:border-brand-primary"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">Area of Interest *</label>
                      <select
                        name="industry"
                        value={formData.industry}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-[#03050D] border border-brand-border rounded-xl text-sm text-white focus:outline-none focus:border-brand-primary"
                      >
                        <option value="Gym Management Software">Gym Management Software</option>
                        <option value="Salon Queue Management Software">Salon Queue Management Software</option>
                        <option value="Accounting Solution for Small Retail">Accounting Solution for Small Retail</option>
                        <option value="MERN Stack Training Admission">MERN Stack Training Admission</option>
                        <option value="Python Training Admission">Python Training Admission</option>
                        <option value="Custom Software Development">Custom Software Development</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">Setup / Team Scale</label>
                      <select
                        name="businessSize"
                        value={formData.businessSize}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-[#03050D] border border-brand-border rounded-xl text-sm text-white focus:outline-none focus:border-brand-primary"
                      >
                        <option value="Individual / Student">Individual / Student</option>
                        <option value="Single Location (1-10 Staff)">Single Location (1-10 Staff)</option>
                        <option value="Multi-Location (11-50 Staff)">Multi-Location (11-50 Staff)</option>
                        <option value="Enterprise Chain (50+ Staff)">Enterprise Chain (50+ Staff)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">Specific Requirements / Queries</label>
                    <textarea
                      name="requirements"
                      rows={3}
                      value={formData.requirements}
                      onChange={handleChange}
                      placeholder="Briefly describe what software features, hardware setups, or course details you need..."
                      className="w-full px-4 py-3 bg-[#03050D] border border-brand-border rounded-xl text-sm text-white focus:outline-none focus:border-brand-primary resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (formData.companyName.trim()) setStep(2);
                    }}
                    disabled={!formData.companyName.trim()}
                    className="w-full py-3.5 bg-gradient-to-r from-brand-primary to-brand-secondary hover:opacity-90 disabled:opacity-50 text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-all shadow-glow-primary"
                  >
                    <span>Next: Contact Details</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-brand-cyan" /> Full Name *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Arun Kumar"
                        className="w-full px-4 py-3 bg-[#03050D] border border-brand-border rounded-xl text-sm text-white focus:outline-none focus:border-brand-primary"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-brand-cyan" /> Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="arun@business.com"
                        className="w-full px-4 py-3 bg-[#03050D] border border-brand-border rounded-xl text-sm text-white focus:outline-none focus:border-brand-primary"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-brand-cyan" /> Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-3 bg-[#03050D] border border-brand-border rounded-xl text-sm text-white focus:outline-none focus:border-brand-primary"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-brand-cyan" /> Preferred Call Time
                      </label>
                      <select
                        name="preferredTime"
                        value={formData.preferredTime}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-[#03050D] border border-brand-border rounded-xl text-sm text-white focus:outline-none focus:border-brand-primary"
                      >
                        <option value="10:00 AM IST">10:00 AM IST</option>
                        <option value="02:00 PM IST">02:00 PM IST</option>
                        <option value="05:00 PM IST">05:00 PM IST</option>
                        <option value="Immediate WhatsApp">Immediate WhatsApp</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="px-5 py-3.5 bg-[#03050D] border border-brand-border text-slate-300 hover:text-white font-semibold rounded-xl transition-colors"
                    >
                      Back
                    </button>

                    <button
                      type="submit"
                      disabled={isSubmitting || !formData.fullName || !formData.email}
                      className="flex-1 py-3.5 bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-cyan hover:opacity-95 disabled:opacity-50 text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-all shadow-glow-primary"
                    >
                      {isSubmitting ? 'Submitting Request...' : 'Confirm Demo / Inquiry'}
                    </button>
                  </div>
                </div>
              )}
            </form>
          ) : (
            <div className="py-8 text-center space-y-4 animate-in zoom-in-95 duration-300">
              <div className="w-16 h-16 rounded-full bg-brand-accent/20 border border-brand-accent text-brand-accent flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="font-heading font-bold text-2xl text-white">Request Received!</h3>
              <p className="text-slate-300 text-sm max-w-md mx-auto leading-relaxed">
                Thank you <span className="text-white font-semibold">{formData.fullName}</span>! Our engineering / admissions team for <span className="text-brand-cyan font-semibold">{formData.industry}</span> will connect with you via email and phone shortly.
              </p>
              <button
                onClick={handleReset}
                className="mt-4 px-8 py-3 bg-brand-primary text-white font-semibold rounded-xl hover:bg-brand-secondary transition-colors"
              >
                Close Window
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
