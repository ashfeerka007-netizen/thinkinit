export interface ProductAssetItem {
  path: string;
  productId: 'gym-management' | 'laundry-management' | 'salon-queue';
  variant: 'hero' | 'desktop' | 'mobile' | 'thumbnail';
  width: number;
  height: number;
  classification: 'conceptual';
  source: string;
}

export interface ProductMediaSet {
  productId: 'gym-management' | 'laundry-management' | 'salon-queue';
  previewType: 'concept';
  hero: string;
  desktop: string;
  mobile: string;
  thumbnail: string;
}

export const productMediaSets: Record<string, ProductMediaSet> = {
  'gym-management': {
    productId: 'gym-management',
    previewType: 'concept',
    hero: '/images/products/gym-management/hero.webp',
    desktop: '/images/products/gym-management/desktop.webp',
    mobile: '/images/products/gym-management/mobile.webp',
    thumbnail: '/images/products/gym-management/thumbnail.webp',
  },
  'laundry-management': {
    productId: 'laundry-management',
    previewType: 'concept',
    hero: '/images/products/laundry-management/hero.webp',
    desktop: '/images/products/laundry-management/desktop.webp',
    mobile: '/images/products/laundry-management/mobile.webp',
    thumbnail: '/images/products/laundry-management/thumbnail.webp',
  },
  'salon-queue': {
    productId: 'salon-queue',
    previewType: 'concept',
    hero: '/images/products/salon-queue/hero.webp',
    desktop: '/images/products/salon-queue/desktop.webp',
    mobile: '/images/products/salon-queue/mobile.webp',
    thumbnail: '/images/products/salon-queue/thumbnail.webp',
  },
};

export const productAssetManifest: ProductAssetItem[] = [
  {
    path: '/images/products/gym-management/hero.webp',
    productId: 'gym-management',
    variant: 'hero',
    width: 1600,
    height: 1067,
    classification: 'conceptual',
    source: 'ThinkinIT Concept UI Render',
  },
  {
    path: '/images/products/gym-management/desktop.webp',
    productId: 'gym-management',
    variant: 'desktop',
    width: 1440,
    height: 900,
    classification: 'conceptual',
    source: 'ThinkinIT Concept UI Render',
  },
  {
    path: '/images/products/gym-management/mobile.webp',
    productId: 'gym-management',
    variant: 'mobile',
    width: 390,
    height: 844,
    classification: 'conceptual',
    source: 'ThinkinIT Concept UI Render',
  },
  {
    path: '/images/products/gym-management/thumbnail.webp',
    productId: 'gym-management',
    variant: 'thumbnail',
    width: 960,
    height: 600,
    classification: 'conceptual',
    source: 'ThinkinIT Concept UI Render',
  },
  {
    path: '/images/products/laundry-management/hero.webp',
    productId: 'laundry-management',
    variant: 'hero',
    width: 1600,
    height: 1067,
    classification: 'conceptual',
    source: 'ThinkinIT Concept UI Render',
  },
  {
    path: '/images/products/laundry-management/desktop.webp',
    productId: 'laundry-management',
    variant: 'desktop',
    width: 1440,
    height: 900,
    classification: 'conceptual',
    source: 'ThinkinIT Concept UI Render',
  },
  {
    path: '/images/products/laundry-management/mobile.webp',
    productId: 'laundry-management',
    variant: 'mobile',
    width: 390,
    height: 844,
    classification: 'conceptual',
    source: 'ThinkinIT Concept UI Render',
  },
  {
    path: '/images/products/laundry-management/thumbnail.webp',
    productId: 'laundry-management',
    variant: 'thumbnail',
    width: 960,
    height: 600,
    classification: 'conceptual',
    source: 'ThinkinIT Concept UI Render',
  },
  {
    path: '/images/products/salon-queue/hero.webp',
    productId: 'salon-queue',
    variant: 'hero',
    width: 1600,
    height: 1067,
    classification: 'conceptual',
    source: 'ThinkinIT Concept UI Render',
  },
  {
    path: '/images/products/salon-queue/desktop.webp',
    productId: 'salon-queue',
    variant: 'desktop',
    width: 1440,
    height: 900,
    classification: 'conceptual',
    source: 'ThinkinIT Concept UI Render',
  },
  {
    path: '/images/products/salon-queue/mobile.webp',
    productId: 'salon-queue',
    variant: 'mobile',
    width: 390,
    height: 844,
    classification: 'conceptual',
    source: 'ThinkinIT Concept UI Render',
  },
  {
    path: '/images/products/salon-queue/thumbnail.webp',
    productId: 'salon-queue',
    variant: 'thumbnail',
    width: 960,
    height: 600,
    classification: 'conceptual',
    source: 'ThinkinIT Concept UI Render',
  },
];
