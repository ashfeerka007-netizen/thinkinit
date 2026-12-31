import React, { useEffect, useState } from 'react';
import { Send, AlertCircle, Loader2 } from 'lucide-react';
import { siteConfig } from '@/config/site';

const SERVICE_PRESELECTION_MAP: Record<string, string> = {
  'resort-homestay-websites': 'Resort or Homestay Website',
  'custom-websites': 'Corporate Website',
  'accounting-software': 'Accounting Software',
  'business-management': 'Business Management Software',
  'delivery-management': 'Delivery Management Software',
  'custom-software': 'Custom Web Application',
};

const PROJECT_TYPES = [
  'Resort or Homestay Website',
  'Corporate Website',
  'Accounting Software',
  'Business Management Software',
  'Delivery Management Software',
  'Custom Web Application',
  'Mobile Application',
  'Existing Software Upgrade',
  'Other',
];

export const QuoteRequestForm: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [projectType, setProjectType] = useState('');
  const [industry, setIndustry] = useState('');
  const [description, setDescription] = useState('');
  const [requiredFeatures, setRequiredFeatures] = useState('');
  const [budget, setBudget] = useState('');
  const [timeline, setTimeline] = useState('');
  const [existingUrl, setExistingUrl] = useState('');
  const [consent, setConsent] = useState(false);
  const [botField, setBotField] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramService = params.get('service');
    if (paramService && Object.prototype.hasOwnProperty.call(SERVICE_PRESELECTION_MAP, paramService)) {
      const mapped = SERVICE_PRESELECTION_MAP[paramService];
      if (mapped) setProjectType(mapped);
    }
  }, []);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!companyName.trim()) next.companyName = 'Please enter your company or business name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!phone.trim()) next.phone = 'Please enter your phone number.';
    if (!projectType) next.projectType = 'Please select a project type.';
    if (!industry.trim()) next.industry = 'Please enter your business industry.';
    if (!description.trim() || description.trim().length < 15) {
      next.description = 'Please describe your project (at least 15 characters).';
    }
    if (!consent) next.consent = 'Please confirm your consent to our Privacy Policy.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    setSubmitError(null);
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const payload = new URLSearchParams({
        'form-name': 'project-quote',
        'bot-field': botField,
        'full-name': fullName.trim(),
        'company-name': companyName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        'project-type': projectType,
        'business-industry': industry.trim(),
        'project-description': description.trim(),
        'required-features': requiredFeatures.trim(),
        'estimated-budget': budget,
        'expected-timeline': timeline.trim(),
        'existing-website-url': existingUrl.trim(),
        consent: consent ? 'accepted' : '',
      });

      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: payload.toString(),
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      window.location.href = '/thank-you/';
    } catch {
      setSubmitError('We could not submit your quote request right now. Please try again.');
      setIsSubmitting(false);
    }
  };

  return (
    <form
      name="project-quote"
      method="POST"
      action="/thank-you/"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5"
    >
      <input type="hidden" name="form-name" value="project-quote" />
      <p className="hidden" aria-hidden="true">
        <label>
          Don’t fill this out if you’re human:{' '}
          <input name="bot-field" value={botField} onChange={(e) => setBotField(e.target.value)} />
        </label>
      </p>

      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-4 rounded-xl bg-red-50 border border-red-200 text-status-error text-sm"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="quote-full-name" className="block text-sm font-semibold text-text-primary mb-1.5">
            Full name <span className="text-status-error" aria-hidden="true">*</span>
          </label>
          <input
            id="quote-full-name"
            name="full-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-border-slate bg-white text-sm text-text-primary focus:border-brand-blue focus:outline-none"
          />
          {errors.fullName && <p className="mt-1 text-xs text-status-error" role="alert">{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="quote-company-name" className="block text-sm font-semibold text-text-primary mb-1.5">
            Company or business name <span className="text-status-error" aria-hidden="true">*</span>
          </label>
          <input
            id="quote-company-name"
            name="company-name"
            type="text"
            required
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            aria-invalid={Boolean(errors.companyName)}
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-border-slate bg-white text-sm text-text-primary focus:border-brand-blue focus:outline-none"
          />
          {errors.companyName && <p className="mt-1 text-xs text-status-error" role="alert">{errors.companyName}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="quote-email" className="block text-sm font-semibold text-text-primary mb-1.5">
            Email address <span className="text-status-error" aria-hidden="true">*</span>
          </label>
          <input
            id="quote-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-border-slate bg-white text-sm text-text-primary focus:border-brand-blue focus:outline-none"
          />
          {errors.email && <p className="mt-1 text-xs text-status-error" role="alert">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="quote-phone" className="block text-sm font-semibold text-text-primary mb-1.5">
            Phone number <span className="text-status-error" aria-hidden="true">*</span>
          </label>
          <input
            id="quote-phone"
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-border-slate bg-white text-sm text-text-primary focus:border-brand-blue focus:outline-none"
          />
          {errors.phone && <p className="mt-1 text-xs text-status-error" role="alert">{errors.phone}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="quote-project-type" className="block text-sm font-semibold text-text-primary mb-1.5">
            Project type <span className="text-status-error" aria-hidden="true">*</span>
          </label>
          <select
            id="quote-project-type"
            name="project-type"
            required
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
            aria-invalid={Boolean(errors.projectType)}
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-border-slate bg-white text-sm text-text-primary focus:border-brand-blue focus:outline-none"
          >
            <option value="">Select project type</option>
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.projectType && <p className="mt-1 text-xs text-status-error" role="alert">{errors.projectType}</p>}
        </div>

        <div>
          <label htmlFor="quote-industry" className="block text-sm font-semibold text-text-primary mb-1.5">
            Business industry <span className="text-status-error" aria-hidden="true">*</span>
          </label>
          <input
            id="quote-industry"
            name="business-industry"
            type="text"
            required
            placeholder="e.g. Hospitality, Retail, Co-operative"
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            aria-invalid={Boolean(errors.industry)}
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-border-slate bg-white text-sm text-text-primary focus:border-brand-blue focus:outline-none"
          />
          {errors.industry && <p className="mt-1 text-xs text-status-error" role="alert">{errors.industry}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="quote-description" className="block text-sm font-semibold text-text-primary mb-1.5">
          Project description <span className="text-status-error" aria-hidden="true">*</span>
        </label>
        <textarea
          id="quote-description"
          name="project-description"
          rows={4}
          required
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          aria-invalid={Boolean(errors.description)}
          placeholder="Describe your objectives, current workflow challenges, and what you want to achieve..."
          className="w-full px-3.5 py-2.5 rounded-xl border border-border-slate bg-white text-sm text-text-primary focus:border-brand-blue focus:outline-none resize-y"
        />
        {errors.description && <p className="mt-1 text-xs text-status-error" role="alert">{errors.description}</p>}
      </div>

      <div>
        <label htmlFor="quote-features" className="block text-sm font-semibold text-text-primary mb-1.5">
          Required features <span className="text-xs font-normal text-text-secondary">(optional)</span>
        </label>
        <textarea
          id="quote-features"
          name="required-features"
          rows={3}
          value={requiredFeatures}
          onChange={(e) => setRequiredFeatures(e.target.value)}
          placeholder="List key modules, integrations, or pages you need..."
          className="w-full px-3.5 py-2.5 rounded-xl border border-border-slate bg-white text-sm text-text-primary focus:border-brand-blue focus:outline-none resize-y"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="quote-budget" className="block text-sm font-semibold text-text-primary mb-1.5">
            Estimated budget{' '}
            <span className="text-xs font-normal text-text-secondary">(optional)</span>
          </label>
          <select
            id="quote-budget"
            name="estimated-budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-border-slate bg-white text-sm text-text-primary focus:border-brand-blue focus:outline-none"
          >
            <option value="">Select range</option>
            {siteConfig.quoteBudgetOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <p className="mt-1 text-[11px] text-text-secondary">
            Enquiry classification only, not fixed pricing.
          </p>
        </div>

        <div>
          <label htmlFor="quote-timeline" className="block text-sm font-semibold text-text-primary mb-1.5">
            Expected timeline{' '}
            <span className="text-xs font-normal text-text-secondary">(optional)</span>
          </label>
          <input
            id="quote-timeline"
            name="expected-timeline"
            type="text"
            placeholder="e.g. 1–2 months"
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-border-slate bg-white text-sm text-text-primary focus:border-brand-blue focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="quote-url" className="block text-sm font-semibold text-text-primary mb-1.5">
            Existing website URL{' '}
            <span className="text-xs font-normal text-text-secondary">(optional)</span>
          </label>
          <input
            id="quote-url"
            name="existing-website-url"
            type="url"
            placeholder="https://example.com"
            value={existingUrl}
            onChange={(e) => setExistingUrl(e.target.value)}
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-border-slate bg-white text-sm text-text-primary focus:border-brand-blue focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="flex items-start gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            name="consent"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-1 w-4 h-4 rounded border-border-slate text-brand-blue focus:ring-brand-blue"
          />
          <span className="text-xs sm:text-sm text-text-secondary">
            I agree to ThinkinIT Technologies processing my project enquiry in accordance with the{' '}
            <a href="/privacy-policy/" className="text-brand-blue underline hover:text-brand-blue-hover">
              Privacy Policy
            </a>
            . <span className="text-status-error" aria-hidden="true">*</span>
          </span>
        </label>
        {errors.consent && <p className="mt-1 text-xs text-status-error" role="alert">{errors.consent}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-xl bg-brand-blue hover:bg-brand-blue-hover disabled:opacity-60 text-white text-sm sm:text-base font-semibold transition-colors cursor-pointer"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            <span>Submitting Quote Request...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" aria-hidden="true" />
            <span>Submit Quote Request</span>
          </>
        )}
      </button>
    </form>
  );
};
