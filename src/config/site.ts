export interface SocialLink {
  name: string;
  url: string;
}

export interface SiteConfig {
  companyName: string;
  brandName: string;
  tagline: string;
  marketingHeadline: string;
  description: string;
  vision: string;
  mission: string;
  coreValues: string[];
  siteUrl: string;
  primaryMarket: string;
  locationLabel: string;
  email: string;
  phone: string;
  whatsappNumber: string;
  whatsappDefaultMessage: string;
  businessHours: string;
  socialLinks: SocialLink[];
  defaultSeo: {
    title: string;
    description: string;
    ogImage: string;
  };
  analytics: {
    gaMeasurementId: string;
    gscVerification: string;
  };
  quoteBudgetOptions: string[];
  featureFlags: {
    enableWhatsAppWidget: boolean;
    enableFutureBlog: boolean;
    enableFutureCareers: boolean;
  };
}

const rawSiteUrl = import.meta.env.PUBLIC_SITE_URL || 'https://www.thinkinit.in';
const normalizedSiteUrl = rawSiteUrl.replace(/\/+$/, '');

const whatsappNumber = (import.meta.env.PUBLIC_WHATSAPP_NUMBER || '').trim();
const businessPhone = (import.meta.env.PUBLIC_BUSINESS_PHONE || '').trim();

export const siteConfig: SiteConfig = {
  companyName: 'ThinkinIT Technologies',
  brandName: 'ThinkinIT',
  tagline: 'Innovate. Integrate. Elevate.',
  marketingHeadline: 'Smart Software. Stronger Businesses.',
  description:
    'ThinkinIT Technologies is a software development and digital solutions company focused on simplifying business operations through practical, intelligent and scalable technology.',
  vision:
    'To empower businesses of every size through accessible, innovative and reliable technology solutions.',
  mission:
    'To design and develop practical, user-friendly and scalable software that simplifies business operations, improves productivity and creates sustainable value for our clients.',
  coreValues: [
    'Innovation',
    'Simplicity',
    'Reliability',
    'Customer-centric development',
    'Continuous improvement',
    'Transparency',
    'Long-term partnerships',
  ],
  siteUrl: normalizedSiteUrl,
  primaryMarket: 'Kerala, India',
  locationLabel: 'Wayanad, Kerala, India',
  email: (import.meta.env.PUBLIC_BUSINESS_EMAIL || 'contact@thinkinit.in').trim(),
  phone: businessPhone,
  whatsappNumber,
  whatsappDefaultMessage:
    'Hello ThinkinIT Technologies, I would like to know more about your software development services.',
  businessHours: '',
  socialLinks: [],
  defaultSeo: {
    title: 'ThinkinIT Technologies | Software Development Company in Wayanad',
    description:
      'ThinkinIT Technologies builds industry-specific software products, custom business management applications, accounting solutions, and professional websites in Wayanad, Kerala.',
    ogImage: '/images/brand/og-default.svg',
  },
  analytics: {
    gaMeasurementId: (import.meta.env.PUBLIC_GA_MEASUREMENT_ID || '').trim(),
    gscVerification: (import.meta.env.PUBLIC_GSC_VERIFICATION || '').trim(),
  },
  quoteBudgetOptions: [
    'Not decided',
    'Below ₹25,000',
    '₹25,000–₹50,000',
    '₹50,000–₹1,00,000',
    '₹1,00,000–₹2,50,000',
    'Above ₹2,50,000',
    'Prefer to discuss',
  ],
  featureFlags: {
    enableWhatsAppWidget: Boolean(whatsappNumber),
    enableFutureBlog: false,
    enableFutureCareers: false,
  },
};

export function buildWhatsAppUrl(customMessage?: string): string | null {
  if (!siteConfig.whatsappNumber) return null;
  const digits = siteConfig.whatsappNumber.replace(/[^\d]/g, '');
  if (!digits) return null;
  const message = customMessage || siteConfig.whatsappDefaultMessage;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
