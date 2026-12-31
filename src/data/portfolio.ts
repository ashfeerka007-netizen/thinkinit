import type { PortfolioProject } from '@/types';

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: 'fortune-nest-resort',
    title: 'Fortune Nest Resort',
    category: 'Hospitality',
    service: 'Hospitality Website Development',
    location: 'Wayanad, Kerala',
    liveUrl: 'https://www.fortunenestresort.com',
    shortDescription:
      'A nature-inspired digital presence for a hospitality property in Wayanad, designed to showcase the property and its guest experience.',
    overview:
      'Fortune Nest Resort needed an inviting, mobile-friendly digital presence that reflects the serene atmosphere of their Wayanad property and makes it easy for prospective guests to explore accommodations and send enquiries.',
    businessContext:
      'Hospitality properties in Wayanad compete for travellers researching stays online across mobile and desktop devices. The goal was to present the property clearly, highlight its natural setting, and provide direct enquiry pathways.',
    designDirection:
      'A calm, nature-inspired visual layout with clean typography, structured room and property presentation, and intuitive navigation across devices.',
    verifiedFunctionality: [
      'Responsive desktop and mobile layout',
      'Property and accommodation showcase',
      'Visual presentation of guest experience and surroundings',
      'Direct visitor contact and enquiry pathways',
    ],
    screenshotDesktop: '/images/portfolio/fortune-nest/desktop.webp',
    screenshotDesktopFull: '/images/portfolio/fortune-nest/desktop-full.webp',
    screenshotTablet: '/images/portfolio/fortune-nest/tablet.webp',
    screenshotMobile: '/images/portfolio/fortune-nest/mobile.webp',
    screenshotMobileFull: '/images/portfolio/fortune-nest/mobile-full.webp',
    thumbnail: '/images/portfolio/fortune-nest/thumbnail.webp',
    gallery: [
      {
        src: '/images/portfolio/fortune-nest/gallery-01.webp',
        caption: 'About Fortune Nest Resort',
      },
      {
        src: '/images/portfolio/fortune-nest/gallery-02.webp',
        caption: 'Accommodation & Stay Showcase',
      },
    ],
    seo: {
      title: 'Fortune Nest Resort Case Study | ThinkinIT Technologies',
      description:
        'Hospitality website development case study for Fortune Nest Resort in Wayanad, Kerala by ThinkinIT Technologies.',
    },
  },
  {
    slug: 'wdpcs',
    title: 'Wayanad District Police Co-operative Society',
    category: 'Institutional',
    service: 'Institutional Website Development',
    location: 'Wayanad, Kerala',
    liveUrl: 'https://www.wdpcs.in',
    shortDescription:
      'A professional digital presence for a co-operative financial institution, focused on presenting organisational information and services.',
    overview:
      'The Wayanad District Police Co-operative Society (WDPCS) required a trustworthy, structured institutional website to present organisational information, member services, and official notices clearly.',
    businessContext:
      'Co-operative financial institutions serve members who value clarity, credibility, and easy access to service information. The website was designed to communicate institutional trust and organise key information cleanly.',
    designDirection:
      'An authoritative, clean institutional interface with structured information hierarchy, accessible typography, and straightforward navigation.',
    verifiedFunctionality: [
      'Responsive institutional web layout',
      'Structured presentation of organisational information and services',
      'Clear navigation for members and visitors',
      'Accessible contact and institutional details',
    ],
    screenshotDesktop: '/images/portfolio/wdpcs/desktop.webp',
    screenshotDesktopFull: '/images/portfolio/wdpcs/desktop-full.webp',
    screenshotTablet: '/images/portfolio/wdpcs/tablet.webp',
    screenshotMobile: '/images/portfolio/wdpcs/mobile.webp',
    screenshotMobileFull: '/images/portfolio/wdpcs/mobile-full.webp',
    thumbnail: '/images/portfolio/wdpcs/thumbnail.webp',
    gallery: [
      {
        src: '/images/portfolio/wdpcs/gallery-01.webp',
        caption: 'WDPCS Institutional Homepage',
      },
      {
        src: '/images/portfolio/wdpcs/gallery-02.webp',
        caption: 'About the Co-operative Society',
      },
    ],
    seo: {
      title: 'Wayanad District Police Co-operative Society Case Study | ThinkinIT',
      description:
        'Institutional website development case study for Wayanad District Police Co-operative Society (WDPCS) by ThinkinIT Technologies.',
    },
  },
];

export interface DemoProject {
  slug: string;
  title: string;
  classification: string;
  category: string;
  liveUrl: string;
  description: string;
  verifiedDemoFeatures: string[];
  screenshotDesktop: string;
  screenshotDesktopFull: string;
  screenshotTablet: string;
  screenshotMobile: string;
  screenshotMobileFull: string;
  thumbnail: string;
  gallery: Array<{ src: string; caption: string }>;
}

export const flyNestDemo: DemoProject = {
  slug: 'flynest-demo',
  title: 'FlyNest',
  classification: 'Interactive Booking Website Demo',
  category: 'Hotel & Resort Booking Website Demo',
  liveUrl: 'https://ashfeerka007-netizen.github.io/flyNest/',
  description:
    'Explore an interactive demonstration of how a modern accommodation booking website can present properties and simplify the guest reservation experience.',
  verifiedDemoFeatures: [
    'Destination, check-in/check-out date, and guest count search bar',
    'Stay category filtering (Hotels, Resorts, Homestays, Villas, Cottages, Eco Stays)',
    'Property listing cards with stay details and instant-explore links',
    'Dedicated property detail pages with photo galleries and reservation summary card',
  ],
  screenshotDesktop: '/images/demos/flynest/desktop.webp',
  screenshotDesktopFull: '/images/demos/flynest/desktop-full.webp',
  screenshotTablet: '/images/demos/flynest/tablet.webp',
  screenshotMobile: '/images/demos/flynest/mobile.webp',
  screenshotMobileFull: '/images/demos/flynest/mobile-full.webp',
  thumbnail: '/images/demos/flynest/thumbnail.webp',
  gallery: [
    {
      src: '/images/demos/flynest/desktop.webp',
      caption: 'FlyNest Homepage — Search & Destination Discovery',
    },
    {
      src: '/images/demos/flynest/property-listing.webp',
      caption: 'Property Listing & Stay Category Filters',
    },
    {
      src: '/images/demos/flynest/property-details.webp',
      caption: 'Property Detail Showcase & Reservation Summary',
    },
  ],
};

export function getPortfolioBySlug(slug: string): PortfolioProject | undefined {
  return portfolioProjects.find((p) => p.slug === slug);
}
