import React, { useState } from 'react';
import { Send, AlertCircle, Loader2 } from 'lucide-react';

const ENQUIRY_TYPES = [
  'Software Product Enquiry',
  'Website Development',
  'Custom Software Development',
  'Accounting Software',
  'Delivery Management Software',
  'Technical Support',
  'General Enquiry',
];

export const ContactForm: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [enquiryType, setEnquiryType] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [botField, setBotField] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!enquiryType) next.enquiryType = 'Please select an enquiry type.';
    if (!message.trim() || message.trim().length < 10) {
      next.message = 'Please enter a brief message (at least 10 characters).';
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
        'form-name': 'contact-enquiry',
        'bot-field': botField,
        'full-name': fullName.trim(),
        'business-name': businessName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        'enquiry-type': enquiryType,
        message: message.trim(),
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
      setSubmitError(
        'We could not submit your enquiry right now. Please try again or email us directly.'
      );
      setIsSubmitting(false);
    }
  };

  return (
    <form
      name="contact-enquiry"
      method="POST"
      action="/thank-you/"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5"
    >
      <input type="hidden" name="form-name" value="contact-enquiry" />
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
          <label htmlFor="contact-full-name" className="block text-sm font-semibold text-text-primary mb-1.5">
            Full name <span className="text-status-error" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-full-name"
            name="full-name"
            type="text"
            required
            autoComplete="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'contact-full-name-error' : undefined}
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-border-slate bg-white text-sm text-text-primary focus:border-brand-blue focus:outline-none"
          />
          {errors.fullName && (
            <p id="contact-full-name-error" className="mt-1.5 text-xs text-status-error" role="alert">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-business-name" className="block text-sm font-semibold text-text-primary mb-1.5">
            Business name <span className="text-xs font-normal text-text-secondary">(optional)</span>
          </label>
          <input
            id="contact-business-name"
            name="business-name"
            type="text"
            autoComplete="organization"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-border-slate bg-white text-sm text-text-primary focus:border-brand-blue focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-email" className="block text-sm font-semibold text-text-primary mb-1.5">
            Email address <span className="text-status-error" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-border-slate bg-white text-sm text-text-primary focus:border-brand-blue focus:outline-none"
          />
          {errors.email && (
            <p id="contact-email-error" className="mt-1.5 text-xs text-status-error" role="alert">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-phone" className="block text-sm font-semibold text-text-primary mb-1.5">
            Phone number <span className="text-xs font-normal text-text-secondary">(optional)</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-border-slate bg-white text-sm text-text-primary focus:border-brand-blue focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-enquiry-type" className="block text-sm font-semibold text-text-primary mb-1.5">
          Enquiry type <span className="text-status-error" aria-hidden="true">*</span>
        </label>
        <select
          id="contact-enquiry-type"
          name="enquiry-type"
          required
          value={enquiryType}
          onChange={(e) => setEnquiryType(e.target.value)}
          aria-invalid={Boolean(errors.enquiryType)}
          aria-describedby={errors.enquiryType ? 'contact-enquiry-type-error' : undefined}
          className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-border-slate bg-white text-sm text-text-primary focus:border-brand-blue focus:outline-none"
        >
          <option value="">Select an enquiry type</option>
          {ENQUIRY_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
        {errors.enquiryType && (
          <p id="contact-enquiry-type-error" className="mt-1.5 text-xs text-status-error" role="alert">
            {errors.enquiryType}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-semibold text-text-primary mb-1.5">
          Message <span className="text-status-error" aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          placeholder="Tell us about your business requirements or questions..."
          className="w-full px-3.5 py-2.5 rounded-xl border border-border-slate bg-white text-sm text-text-primary focus:border-brand-blue focus:outline-none resize-y"
        />
        {errors.message && (
          <p id="contact-message-error" className="mt-1.5 text-xs text-status-error" role="alert">
            {errors.message}
          </p>
        )}
      </div>

      <div>
        <label className="flex items-start gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            name="consent"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? 'contact-consent-error' : undefined}
            className="mt-1 w-4 h-4 rounded border-border-slate text-brand-blue focus:ring-brand-blue"
          />
          <span className="text-xs sm:text-sm text-text-secondary">
            I agree to ThinkinIT Technologies processing my enquiry details in accordance with the{' '}
            <a href="/privacy-policy/" className="text-brand-blue underline hover:text-brand-blue-hover">
              Privacy Policy
            </a>
            . <span className="text-status-error" aria-hidden="true">*</span>
          </span>
        </label>
        {errors.consent && (
          <p id="contact-consent-error" className="mt-1.5 text-xs text-status-error" role="alert">
            {errors.consent}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-xl bg-brand-blue hover:bg-brand-blue-hover disabled:opacity-60 text-white text-sm sm:text-base font-semibold transition-colors cursor-pointer"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            <span>Sending Enquiry...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" aria-hidden="true" />
            <span>Send Enquiry</span>
          </>
        )}
      </button>
    </form>
  );
};
