import React, { useEffect, useState } from 'react';
import { Calendar, AlertCircle, Loader2, Info } from 'lucide-react';

const PRODUCT_OPTIONS: Record<string, string> = {
  'gym-management': 'Gym Management Software',
  'laundry-management': 'Laundry Management Application',
  'salon-queue': 'Salon & Barber Queue Management',
  other: 'Other Software Requirements',
};

export const DemoRequestForm: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [businessType, setBusinessType] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [productInterest, setProductInterest] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [requirements, setRequirements] = useState('');
  const [consent, setConsent] = useState(false);
  const [botField, setBotField] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramProduct = params.get('product');
    if (paramProduct && Object.prototype.hasOwnProperty.call(PRODUCT_OPTIONS, paramProduct)) {
      const label = PRODUCT_OPTIONS[paramProduct];
      if (label) setProductInterest(label);
    }
  }, []);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!businessName.trim()) next.businessName = 'Please enter your business name.';
    if (!businessType.trim()) next.businessType = 'Please enter your business type.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!phone.trim()) next.phone = 'Please enter your phone number.';
    if (!productInterest) next.productInterest = 'Please select a product of interest.';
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
        'form-name': 'demo-request',
        'bot-field': botField,
        'full-name': fullName.trim(),
        'business-name': businessName.trim(),
        'business-type': businessType.trim(),
        email: email.trim(),
        phone: phone.trim(),
        'product-of-interest': productInterest,
        'preferred-date': preferredDate,
        'preferred-time': preferredTime,
        'additional-requirements': requirements.trim(),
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
      setSubmitError('We could not submit your demo request right now. Please try again.');
      setIsSubmitting(false);
    }
  };

  return (
    <form
      name="demo-request"
      method="POST"
      action="/thank-you/"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5"
    >
      <input type="hidden" name="form-name" value="demo-request" />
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
          <label htmlFor="demo-full-name" className="block text-sm font-semibold text-text-primary mb-1.5">
            Full name <span className="text-status-error" aria-hidden="true">*</span>
          </label>
          <input
            id="demo-full-name"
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
          <label htmlFor="demo-business-name" className="block text-sm font-semibold text-text-primary mb-1.5">
            Business name <span className="text-status-error" aria-hidden="true">*</span>
          </label>
          <input
            id="demo-business-name"
            name="business-name"
            type="text"
            required
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            aria-invalid={Boolean(errors.businessName)}
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-border-slate bg-white text-sm text-text-primary focus:border-brand-blue focus:outline-none"
          />
          {errors.businessName && <p className="mt-1 text-xs text-status-error" role="alert">{errors.businessName}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="demo-business-type" className="block text-sm font-semibold text-text-primary mb-1.5">
            Business type <span className="text-status-error" aria-hidden="true">*</span>
          </label>
          <input
            id="demo-business-type"
            name="business-type"
            type="text"
            required
            placeholder="e.g. Fitness Centre, Laundry, Salon"
            value={businessType}
            onChange={(e) => setBusinessType(e.target.value)}
            aria-invalid={Boolean(errors.businessType)}
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-border-slate bg-white text-sm text-text-primary focus:border-brand-blue focus:outline-none"
          />
          {errors.businessType && <p className="mt-1 text-xs text-status-error" role="alert">{errors.businessType}</p>}
        </div>

        <div>
          <label htmlFor="demo-product" className="block text-sm font-semibold text-text-primary mb-1.5">
            Product of interest <span className="text-status-error" aria-hidden="true">*</span>
          </label>
          <select
            id="demo-product"
            name="product-of-interest"
            required
            value={productInterest}
            onChange={(e) => setProductInterest(e.target.value)}
            aria-invalid={Boolean(errors.productInterest)}
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-border-slate bg-white text-sm text-text-primary focus:border-brand-blue focus:outline-none"
          >
            <option value="">Select a product</option>
            {Object.values(PRODUCT_OPTIONS).map((label) => (
              <option key={label} value={label}>
                {label}
              </option>
            ))}
          </select>
          {errors.productInterest && (
            <p className="mt-1 text-xs text-status-error" role="alert">{errors.productInterest}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="demo-email" className="block text-sm font-semibold text-text-primary mb-1.5">
            Email address <span className="text-status-error" aria-hidden="true">*</span>
          </label>
          <input
            id="demo-email"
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
          <label htmlFor="demo-phone" className="block text-sm font-semibold text-text-primary mb-1.5">
            Phone number <span className="text-status-error" aria-hidden="true">*</span>
          </label>
          <input
            id="demo-phone"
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
          <label htmlFor="demo-date" className="block text-sm font-semibold text-text-primary mb-1.5">
            Preferred demonstration date{' '}
            <span className="text-xs font-normal text-text-secondary">(optional)</span>
          </label>
          <input
            id="demo-date"
            name="preferred-date"
            type="date"
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-border-slate bg-white text-sm text-text-primary focus:border-brand-blue focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="demo-time" className="block text-sm font-semibold text-text-primary mb-1.5">
            Preferred time{' '}
            <span className="text-xs font-normal text-text-secondary">(optional)</span>
          </label>
          <input
            id="demo-time"
            name="preferred-time"
            type="time"
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-border-slate bg-white text-sm text-text-primary focus:border-brand-blue focus:outline-none"
          />
        </div>
      </div>

      <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-blue-50/70 border border-blue-200 text-xs sm:text-sm text-text-primary">
        <Info className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" aria-hidden="true" />
        <span>
          Requested demonstration dates and times are subject to confirmation by our team.
        </span>
      </div>

      <div>
        <label htmlFor="demo-requirements" className="block text-sm font-semibold text-text-primary mb-1.5">
          Additional requirements{' '}
          <span className="text-xs font-normal text-text-secondary">(optional)</span>
        </label>
        <textarea
          id="demo-requirements"
          name="additional-requirements"
          rows={3}
          value={requirements}
          onChange={(e) => setRequirements(e.target.value)}
          placeholder="Tell us about your team size, branch count, or specific features you want to see..."
          className="w-full px-3.5 py-2.5 rounded-xl border border-border-slate bg-white text-sm text-text-primary focus:border-brand-blue focus:outline-none resize-y"
        />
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
            I agree to ThinkinIT Technologies processing my demo request in accordance with the{' '}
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
            <span>Submitting Request...</span>
          </>
        ) : (
          <>
            <Calendar className="w-4 h-4" aria-hidden="true" />
            <span>Request Demonstration</span>
          </>
        )}
      </button>
    </form>
  );
};
