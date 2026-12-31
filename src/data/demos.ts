export type DemoCategory =
  | 'Business Operations'
  | 'Finance'
  | 'Hospitality'
  | 'Logistics'
  | 'Custom Solutions';

export interface DemoCatalogItem {
  id: string;
  title: string;
  category: DemoCategory;
  description: string;
  demoUrl: string;
  isExternal?: boolean;
  serviceUrl: string;
  serviceLabel: string;
  thumbnail: string;
  badge: string;
}

export const DEMO_CATEGORIES: DemoCategory[] = [
  'Business Operations',
  'Finance',
  'Hospitality',
  'Logistics',
  'Custom Solutions',
];

export const demoCatalog: DemoCatalogItem[] = [
  {
    id: 'gym-management',
    title: 'Gym Management Software',
    category: 'Business Operations',
    description:
      'Interactive concept preview covering member profiles, attendance tracking, renewals, and payment summaries.',
    demoUrl: '/products/gym-management-software/#demo',
    serviceUrl: '/products/gym-management-software/',
    serviceLabel: 'Explore Product',
    thumbnail: '/images/products/gym-management/thumbnail.webp',
    badge: 'Product Concept',
  },
  {
    id: 'laundry-management',
    title: 'Laundry Management Application',
    category: 'Business Operations',
    description:
      'Step-by-step garment workflow from collection and washing through pressing, ready status, and delivery.',
    demoUrl: '/products/laundry-management-software/#demo',
    serviceUrl: '/products/laundry-management-software/',
    serviceLabel: 'Explore Product',
    thumbnail: '/images/products/laundry-management/thumbnail.webp',
    badge: 'Product Concept',
  },
  {
    id: 'salon-queue',
    title: 'Salon & Barber Queue Management',
    category: 'Business Operations',
    description:
      'Simulated live digital token queue, chair availability, and customer mobile wait-time preview.',
    demoUrl: '/products/salon-queue-management-software/#demo',
    serviceUrl: '/products/salon-queue-management-software/',
    serviceLabel: 'Explore Product',
    thumbnail: '/images/products/salon-queue/thumbnail.webp',
    badge: 'Product Concept',
  },
  {
    id: 'business-management',
    title: 'ThinkinIT Business Manager',
    category: 'Business Operations',
    description:
      'Interactive retail ERP workspace with live inventory adjustments, POS billing, and purchase stock updates.',
    demoUrl: '/demos/business-management/',
    serviceUrl: '/services/business-management-software/',
    serviceLabel: 'Explore Service',
    thumbnail: '/images/demos/business-management/thumbnail.webp',
    badge: 'Interactive Concept Demo',
  },
  {
    id: 'accounting',
    title: 'ThinkinIT Accounting',
    category: 'Finance',
    description:
      'Double-entry accounting workspace with balanced voucher entry, General Ledger, Trial Balance, P&L, and Balance Sheet.',
    demoUrl: '/demos/accounting/',
    serviceUrl: '/services/accounting-software-development/',
    serviceLabel: 'Explore Service',
    thumbnail: '/images/demos/accounting/thumbnail.webp',
    badge: 'Interactive Concept Demo',
  },
  {
    id: 'flynest-hospitality',
    title: 'FlyNest Resort & Hotel Booking Website',
    category: 'Hospitality',
    description:
      'Interactive hospitality booking website demonstration showcasing property discovery and reservation workflows.',
    demoUrl: 'https://ashfeerka007-netizen.github.io/flyNest/',
    isExternal: true,
    serviceUrl: '/services/resort-homestay-website-development/',
    serviceLabel: 'Explore Service',
    thumbnail: '/images/demos/flynest/thumbnail.webp',
    badge: 'Live Booking Demo',
  },
  {
    id: 'delivery-management',
    title: 'ThinkinIT Delivery',
    category: 'Logistics',
    description:
      'Synchronised dispatch dashboard, partner mobile companion app, simulated route tracking, and settlement math.',
    demoUrl: '/demos/delivery-management/',
    serviceUrl: '/services/delivery-management-software/',
    serviceLabel: 'Explore Service',
    thumbnail: '/images/demos/delivery-management/thumbnail.webp',
    badge: 'Interactive Concept Demo',
  },
  {
    id: 'custom-website',
    title: 'Custom Website Development',
    category: 'Custom Solutions',
    description:
      'Responsive multi-device business website preview with live desktop, tablet, and mobile layout switching.',
    demoUrl: '/demos/custom-website/',
    serviceUrl: '/services/custom-website-development/',
    serviceLabel: 'Explore Service',
    thumbnail: '/images/demos/custom-website/thumbnail.webp',
    badge: 'Interactive Concept Demo',
  },
  {
    id: 'workflow-studio',
    title: 'ThinkinIT Workflow Studio',
    category: 'Custom Solutions',
    description:
      'Custom 5-stage business process builder demonstrating request routing, owner assignment, and approvals.',
    demoUrl: '/demos/custom-software/',
    serviceUrl: '/services/custom-software-development/',
    serviceLabel: 'Explore Service',
    thumbnail: '/images/demos/workflow-studio/thumbnail.webp',
    badge: 'Interactive Concept Demo',
  },
];

export const SERVICE_DEMO_ROUTES: Record<string, { url: string; label: string; external?: boolean }> = {
  'resort-homestay-websites': {
    url: 'https://ashfeerka007-netizen.github.io/flyNest/',
    label: 'Explore Live Demo',
    external: true,
  },
  'custom-websites': {
    url: '/demos/custom-website/',
    label: 'Try Demo',
  },
  'accounting-software': {
    url: '/demos/accounting/',
    label: 'Try Accounting Demo',
  },
  'business-management': {
    url: '/demos/business-management/',
    label: 'Try Business Management Demo',
  },
  'delivery-management': {
    url: '/demos/delivery-management/',
    label: 'Try Delivery Demo',
  },
  'custom-software': {
    url: '/demos/custom-software/',
    label: 'Try Workflow Demo',
  },
};
