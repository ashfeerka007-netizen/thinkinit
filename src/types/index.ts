export type FeatureStatus = 'Available' | 'Configurable' | 'Planned' | 'Unverified';

export interface ProductFeature {
  name: string;
  description: string;
  status: FeatureStatus;
}

export interface ProductWorkflowStep {
  step: string;
  title: string;
  description: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Product {
  slug: string;
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  heroHeading: string;
  shortDescription: string;
  overview: string;
  iconName: 'Dumbbell' | 'Shirt' | 'Scissors';
  accentColor: string;
  challenges: string[];
  solution: string;
  keyBenefits: string[];
  businessBenefits: string[];
  targetCustomers: string[];
  features: ProductFeature[];
  workflow: ProductWorkflowStep[];
  faqs: FAQItem[];
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  whatsappMessage: string;
}

export interface Service {
  slug: string;
  id: string;
  name: string;
  shortName: string;
  heroHeading: string;
  shortDescription: string;
  description: string;
  iconName: 'Building2' | 'Globe' | 'Calculator' | 'Layers' | 'Truck' | 'Code2';
  problemsAddressed: string[];
  capabilities: string[];
  deliverables: string[];
  targetCustomers: string[];
  relatedPortfolioSlugs: string[];
  faqs: FAQItem[];
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  whatsappMessage: string;
}

export interface PortfolioProject {
  slug: string;
  title: string;
  category: 'Hospitality' | 'Institutional';
  service: string;
  location: string;
  liveUrl: string;
  shortDescription: string;
  overview: string;
  businessContext: string;
  designDirection: string;
  verifiedFunctionality: string[];
  screenshotDesktop?: string;
  screenshotDesktopFull?: string;
  screenshotTablet?: string;
  screenshotMobile?: string;
  screenshotMobileFull?: string;
  thumbnail?: string;
  gallery?: Array<{ src: string; caption: string }>;
  seo: {
    title: string;
    description: string;
  };
}

export interface NavDropdownItem {
  label: string;
  href: string;
  description: string;
  iconName: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavDropdownItem[];
}
