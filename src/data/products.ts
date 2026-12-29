import type { Product } from '@/types';

export const products: Product[] = [
  {
    slug: 'gym-management-software',
    id: 'gym-management',
    name: 'Gym Management Software',
    shortName: 'Gym Management',
    tagline: 'Centralised Fitness Centre & Membership Administration',
    heroHeading: 'Manage Your Gym. Focus on Fitness.',
    shortDescription:
      'Simplify membership management, subscription renewals, attendance, payments and everyday fitness centre operations.',
    overview:
      'A centralised software solution designed to simplify fitness centre administration and improve everyday business operations.',
    iconName: 'Dumbbell',
    accentColor: '#2563EB',
    challenges: [
      'Manual registers and spreadsheets make tracking active vs. expired memberships error-prone.',
      'Missed subscription renewals lead to uncollected revenue and awkward front-desk follow-ups.',
      'Scattered payment records make it difficult to see outstanding dues or daily cash flow.',
    ],
    solution:
      'ThinkinIT Gym Management Software brings member records, subscription plans, attendance logging, payment tracking, and operational reporting into a single structured workspace.',
    keyBenefits: [
      'Centralised member profiles & subscription tracking',
      'Clear visibility of renewals & outstanding dues',
      'Daily payment, expense & revenue summaries',
    ],
    businessBenefits: [
      'Reduce manual record keeping across front-desk and administrative tasks.',
      'Improve membership tracking with structured plan and renewal records.',
      'Monitor renewals and outstanding payments clearly.',
      'Simplify daily administration for gym owners and staff.',
      'Gain better visibility into business performance with revenue and expense tracking.',
    ],
    targetCustomers: [
      'Gyms',
      'Fitness centres',
      'Boxing clubs',
      'Yoga studios',
      'Personal training centres',
    ],
    features: [
      {
        name: 'Member registration & profiles',
        description: 'Maintain structured member records, contact details, and plan history.',
        status: 'Available',
      },
      {
        name: 'Membership plans & subscription management',
        description: 'Configure monthly, quarterly, annual, or custom training packages.',
        status: 'Available',
      },
      {
        name: 'Membership renewal tracking',
        description: 'Monitor upcoming expirations and overdue renewals from one view.',
        status: 'Available',
      },
      {
        name: 'Attendance tracking',
        description: 'Log member check-ins to monitor regular attendance patterns.',
        status: 'Available',
      },
      {
        name: 'Payment collection & outstanding dues',
        description: 'Record partial or full payments and keep clear balances per member.',
        status: 'Available',
      },
      {
        name: 'Expense management & revenue reports',
        description: 'Track facility expenses alongside membership collections.',
        status: 'Available',
      },
      {
        name: 'Dashboard analytics & staff management',
        description: 'Role-appropriate operational overview for owners and front-desk staff.',
        status: 'Configurable',
      },
      {
        name: 'WhatsApp renewal reminders',
        description: 'Optional workflow customisation for renewal and payment reminders.',
        status: 'Configurable',
      },
      {
        name: 'Biometric access control integration',
        description: 'Optional hardware integration depending on supported gate/reader models.',
        status: 'Configurable',
      },
      {
        name: 'Subscription-based access validation',
        description: 'Validate active membership status at entry points when paired with access hardware.',
        status: 'Planned',
      },
    ],
    workflow: [
      {
        step: '01',
        title: 'Register Member',
        description: 'Capture member details and assign an appropriate membership plan.',
      },
      {
        step: '02',
        title: 'Record Payment',
        description: 'Log fees, track partial payments, and generate clear payment records.',
      },
      {
        step: '03',
        title: 'Track Attendance & Renewals',
        description: 'Monitor daily check-ins and identify memberships approaching expiry.',
      },
      {
        step: '04',
        title: 'Review Operations',
        description: 'Check collections, expenses, and pending dues in structured reports.',
      },
    ],
    faqs: [
      {
        question: 'Can we see a live demonstration before deciding?',
        answer:
          'Yes. You can request a guided demonstration through our Request a Demo page to review the interface and discuss your fitness centre requirements.',
      },
      {
        question: 'Can the software be tailored for a boxing club or yoga studio?',
        answer:
          'Yes. Membership plans, terminology, and reporting fields can be configured to match gyms, boxing clubs, yoga studios, or personal training centres.',
      },
      {
        question: 'Are biometric devices and WhatsApp reminders included by default?',
        answer:
          'Core member, subscription, attendance, and payment workflows are standard. Biometric hardware integration and WhatsApp reminder workflows are available as configurable customisations based on your setup.',
      },
    ],
    seo: {
      title: 'Gym Management Software | ThinkinIT Technologies',
      description:
        'Gym management software in Kerala for fitness centres, boxing clubs, and studios. Manage member registrations, subscriptions, attendance, payments, and renewals.',
      keywords: [
        'Gym management software Kerala',
        'Gym membership management software',
        'Fitness centre management software',
      ],
    },
    whatsappMessage:
      'Hello ThinkinIT Technologies, I would like to know more about your Gym Management Software and request a demo.',
  },
  {
    slug: 'laundry-management-software',
    id: 'laundry-management',
    name: 'Laundry Management Application',
    shortName: 'Laundry Management',
    tagline: 'End-to-End Order, Garment & Billing Control',
    heroHeading: 'From Collection to Delivery. Everything Organised.',
    shortDescription:
      'Manage customer orders, garment tracking, billing, payment collection and laundry workflows from a centralised platform.',
    overview:
      'A digital management solution designed to streamline laundry operations and improve customer service.',
    iconName: 'Shirt',
    accentColor: '#06B6D4',
    challenges: [
      'Paper order slips are easily misplaced, leading to garment mix-ups and delays.',
      'Tracking wash, iron, fold, and ready-for-pickup stages manually slows down counter staff.',
      'Pending balances and credit customers are hard to reconcile without structured billing.',
    ],
    solution:
      'ThinkinIT Laundry Management Application organises customer intake, garment categorisation, service pricing, order status updates, billing, and outstanding balances in one unified workflow.',
    keyBenefits: [
      'Structured garment intake & order status tracking',
      'Accurate service billing & balance management',
      'Pickup, delivery & customer order history',
    ],
    businessBenefits: [
      'Eliminate paper slips and reduce garment misplacement.',
      'Give counter staff instant visibility into order status from intake to delivery.',
      'Track paid, partial, and pending customer balances accurately.',
      'Maintain complete customer order histories for faster repeat service.',
    ],
    targetCustomers: [
      'Laundry businesses',
      'Dry cleaners',
      'Commercial laundry operators',
      'Laundry pickup and delivery services',
    ],
    features: [
      {
        name: 'Customer registration & order history',
        description: 'Look up repeat customers and review past orders quickly.',
        status: 'Available',
      },
      {
        name: 'Order creation & garment categorisation',
        description: 'Log items by garment type, service category, and quantity.',
        status: 'Available',
      },
      {
        name: 'Service pricing & billing',
        description: 'Apply wash, dry-clean, or press rates consistently and generate bills.',
        status: 'Available',
      },
      {
        name: 'Order status tracking',
        description: 'Track orders across received, processing, ready, and delivered stages.',
        status: 'Available',
      },
      {
        name: 'Payment management & outstanding balances',
        description: 'Record advance payments, cash/digital settlements, and pending dues.',
        status: 'Available',
      },
      {
        name: 'Pickup & delivery management',
        description: 'Coordinate scheduled pickups and doorstep deliveries.',
        status: 'Configurable',
      },
      {
        name: 'Customer notifications',
        description: 'Optional status alerts when orders are ready or out for delivery.',
        status: 'Configurable',
      },
      {
        name: 'Business reports & expense tracking',
        description: 'Summarise daily collections, order volumes, and operational expenses.',
        status: 'Configurable',
      },
      {
        name: 'Multi-branch management',
        description: 'Centralised oversight across multiple collection counters or outlets.',
        status: 'Configurable',
      },
    ],
    workflow: [
      {
        step: '01',
        title: 'Log Order & Garments',
        description: 'Select customer, add garment items, and apply service pricing.',
      },
      {
        step: '02',
        title: 'Update Processing Status',
        description: 'Move orders through washing, pressing, and quality check stages.',
      },
      {
        step: '03',
        title: 'Settle Billing',
        description: 'Record advance or final payments and track any remaining balance.',
      },
      {
        step: '04',
        title: 'Complete Handover',
        description: 'Mark orders delivered at counter or via pickup/delivery workflow.',
      },
    ],
    faqs: [
      {
        question: 'Does it support different pricing for washing, dry cleaning, and ironing?',
        answer:
          'Yes. Service categories and per-garment pricing can be structured around your laundry or dry-cleaning rate card.',
      },
      {
        question: 'Can we manage pickup and delivery orders as well as walk-in counter orders?',
        answer:
          'Yes. Walk-in counter orders are standard, and pickup and delivery coordination can be configured to match your operational workflow.',
      },
      {
        question: 'Is multi-branch support available?',
        answer:
          'Multi-branch workflows can be configured when your business operates multiple collection points or processing units.',
      },
    ],
    seo: {
      title: 'Laundry Management Software | ThinkinIT Technologies',
      description:
        'Laundry management and billing software in India for dry cleaners and commercial laundries. Track garments, orders, billing, and deliveries.',
      keywords: [
        'Laundry management software India',
        'Laundry billing software',
        'Laundry order management application',
      ],
    },
    whatsappMessage:
      'Hello ThinkinIT Technologies, I would like to know more about your Laundry Management Application and request a demo.',
  },
  {
    slug: 'salon-queue-management-software',
    id: 'salon-queue',
    name: 'Salon & Barber Queue Management',
    shortName: 'Salon Queue Management',
    tagline: 'Digital Tokens, Wait-Time Visibility & Service Billing',
    heroHeading: 'Less Waiting. Better Customer Experiences.',
    shortDescription:
      'Create a better customer experience with digital queues, estimated waiting times, appointment management and streamlined salon operations.',
    overview:
      'A digital queue and service management solution designed for modern barber shops, salons and grooming businesses.',
    iconName: 'Scissors',
    accentColor: '#2563EB',
    challenges: [
      'Walk-in customers leave when they cannot tell how long the wait will be.',
      'Managing multiple chairs, stylists, and overlapping appointments creates front-desk friction.',
      'Manual service billing slows down checkout during peak hours.',
    ],
    solution:
      'ThinkinIT Salon & Barber Queue Management organises walk-in tokens, live queue status, stylist assignment, service catalogues, and billing so customers enjoy a calmer, more predictable visit.',
    keyBenefits: [
      'Digital token generation & live queue view',
      'Estimated waiting time & stylist assignment',
      'Integrated service catalogue & billing',
    ],
    businessBenefits: [
      'Reduce perceived wait times and walk-aways with clear queue visibility.',
      'Balance workloads fairly across barbers and stylists.',
      'Speed up checkout with a structured service catalogue and billing.',
      'Build repeat business with organised customer visit history.',
    ],
    targetCustomers: [
      'Barber shops',
      'Hair salons',
      'Grooming studios',
      'Beauty parlours',
      'Multi-chair salons',
    ],
    features: [
      {
        name: 'Digital token generation & live queue',
        description: 'Issue tokens for walk-ins and display current queue progression clearly.',
        status: 'Available',
      },
      {
        name: 'Estimated waiting time',
        description: 'Provide realistic wait-time estimates based on active queue and service duration.',
        status: 'Available',
      },
      {
        name: 'Customer registration & history',
        description: 'Keep customer profiles and past service preferences accessible.',
        status: 'Available',
      },
      {
        name: 'Service catalogue & pricing',
        description: 'Organise grooming services, durations, and standard pricing.',
        status: 'Available',
      },
      {
        name: 'Staff assignment',
        description: 'Assign walk-in or scheduled customers to specific barbers or stylists.',
        status: 'Available',
      },
      {
        name: 'Billing & payment tracking',
        description: 'Generate service bills and record daily payments cleanly.',
        status: 'Available',
      },
      {
        name: 'Appointment scheduling',
        description: 'Combine pre-booked appointments with walk-in queue management.',
        status: 'Configurable',
      },
      {
        name: 'Queue notifications',
        description: 'Optional customer alerts when their turn is approaching.',
        status: 'Configurable',
      },
      {
        name: 'Daily business reports',
        description: 'Track daily service counts, staff activity, and revenue summaries.',
        status: 'Configurable',
      },
    ],
    workflow: [
      {
        step: '01',
        title: 'Issue Digital Token',
        description: 'Register walk-in or scheduled customers and assign a service and stylist.',
      },
      {
        step: '02',
        title: 'Display Live Queue',
        description: 'Customers see their queue position and estimated wait time transparently.',
      },
      {
        step: '03',
        title: 'Deliver Service',
        description: 'Mark chairs active and completed as each customer is served.',
      },
      {
        step: '04',
        title: 'Complete Billing',
        description: 'Close the visit with fast service billing and payment recording.',
      },
    ],
    faqs: [
      {
        question: 'Can it handle both walk-in customers and scheduled appointments?',
        answer:
          'Yes. Walk-in digital tokens are core, and appointment scheduling can be configured alongside the live queue.',
      },
      {
        question: 'Does it work for multi-chair salons and barber shops?',
        answer:
          'Yes. You can configure multiple stylists or barbers and assign services and queue slots per chair.',
      },
      {
        question: 'How do we get pricing for our salon?',
        answer:
          'Pricing depends on your branch count and required customisations. Request a demo or contact us for a tailored quote.',
      },
    ],
    seo: {
      title: 'Salon & Barber Queue Management Software | ThinkinIT',
      description:
        'Digital salon queue management and barber shop software. Manage digital tokens, estimated wait times, stylist assignments, and billing.',
      keywords: [
        'Salon queue management software',
        'Barber shop management software',
        'Digital queue management system',
      ],
    },
    whatsappMessage:
      'Hello ThinkinIT Technologies, I would like to know more about your Salon & Barber Queue Management Software and request a demo.',
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
