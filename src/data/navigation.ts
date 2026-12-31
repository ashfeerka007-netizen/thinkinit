import type { NavItem } from '@/types';

export const mainNavigation: NavItem[] = [
  {
    label: 'Home',
    href: '/',
  },
  {
    label: 'Products',
    href: '/products/',
    children: [
      {
        label: 'Gym Management Software',
        href: '/products/gym-management-software/',
        description: 'Memberships, renewals, attendance & payment tracking',
        iconName: 'Dumbbell',
      },
      {
        label: 'Laundry Management Application',
        href: '/products/laundry-management-software/',
        description: 'Garment intake, order tracking, billing & delivery',
        iconName: 'Shirt',
      },
      {
        label: 'Salon & Barber Queue Management',
        href: '/products/salon-queue-management-software/',
        description: 'Digital tokens, wait times, staff & service billing',
        iconName: 'Scissors',
      },
      {
        label: 'View All Products',
        href: '/products/',
        description: 'Explore our complete software product suite',
        iconName: 'LayoutGrid',
      },
    ],
  },
  {
    label: 'Services',
    href: '/services/',
    children: [
      {
        label: 'Resort & Hotel Booking Websites',
        href: '/services/resort-homestay-website-development/',
        description: 'Property showcases & customised reservation workflows',
        iconName: 'Building2',
      },
      {
        label: 'Custom Website Development',
        href: '/services/custom-website-development/',
        description: 'Corporate, institutional & small business websites',
        iconName: 'Globe',
      },
      {
        label: 'Accounting Software',
        href: '/services/accounting-software-development/',
        description: 'Tailored ledgers, invoicing & financial reporting',
        iconName: 'Calculator',
      },
      {
        label: 'Business Management Software',
        href: '/services/business-management-software/',
        description: 'Unified inventory, sales, purchases & operations',
        iconName: 'Layers',
      },
      {
        label: 'Delivery Management Software',
        href: '/services/delivery-management-software/',
        description: 'Dispatch, order tracking & partner settlements',
        iconName: 'Truck',
      },
      {
        label: 'Custom Software Development',
        href: '/services/custom-software-development/',
        description: 'Bespoke web apps, APIs & system modernisation',
        iconName: 'Code2',
      },
      {
        label: 'View All Services',
        href: '/services/',
        description: 'See all custom development capabilities',
        iconName: 'ArrowRight',
      },
    ],
  },
  {
    label: 'Live Demos',
    href: '/demos/',
  },
  {
    label: 'Our Work',
    href: '/portfolio/',
  },
  {
    label: 'About',
    href: '/about/',
  },
  {
    label: 'Contact',
    href: '/contact/',
  },
];
