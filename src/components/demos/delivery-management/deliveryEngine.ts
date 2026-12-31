export type DeliveryStatus =
  | 'New Order'
  | 'Partner Assigned'
  | 'Picked Up'
  | 'Out for Delivery'
  | 'Delivered';

export const DELIVERY_WORKFLOW_STEPS: DeliveryStatus[] = [
  'New Order',
  'Partner Assigned',
  'Picked Up',
  'Out for Delivery',
  'Delivered',
];

export interface DeliveryOrder {
  id: string;
  merchant: string;
  pickupLocation: string;
  deliveryLocation: string;
  customerName: string;
  orderValue: number;
  deliveryCharge: number;
  assignedPartner: string | null;
  status: DeliveryStatus;
  settled: boolean;
}

export const DELIVERY_PARTNERS = [
  'Arjun K. (Two-Wheeler)',
  'Nikhil R. (Express Van)',
  'Salim M. (Two-Wheeler)',
];

export const INITIAL_DELIVERY_ORDERS: DeliveryOrder[] = [
  {
    id: 'DLV-301',
    merchant: 'Malabar Fresh Mart',
    pickupLocation: 'Kalpetta Main Road',
    deliveryLocation: 'Muttil Junction',
    customerName: 'Ananya Menon (Sample)',
    orderValue: 1450,
    deliveryCharge: 80,
    assignedPartner: null,
    status: 'New Order',
    settled: false,
  },
  {
    id: 'DLV-302',
    merchant: 'GreenLeaf Pharmacy',
    pickupLocation: 'Sulthan Bathery Town',
    deliveryLocation: 'Meenangadi',
    customerName: 'Ramesh Nair (Sample)',
    orderValue: 820,
    deliveryCharge: 60,
    assignedPartner: 'Arjun K. (Two-Wheeler)',
    status: 'Partner Assigned',
    settled: false,
  },
  {
    id: 'DLV-303',
    merchant: 'Wayanad Spice Kitchen',
    pickupLocation: 'Vythiri Bazaar',
    deliveryLocation: 'Chundale Estate Road',
    customerName: 'Priya Thomas (Sample)',
    orderValue: 1180,
    deliveryCharge: 70,
    assignedPartner: 'Salim M. (Two-Wheeler)',
    status: 'Out for Delivery',
    settled: false,
  },
  {
    id: 'DLV-304',
    merchant: 'City Bakers & Cafe',
    pickupLocation: 'Mananthavady Central',
    deliveryLocation: 'Kattikulam',
    customerName: 'Faisal P. (Sample)',
    orderValue: 640,
    deliveryCharge: 55,
    assignedPartner: 'Nikhil R. (Express Van)',
    status: 'Delivered',
    settled: true,
  },
];

export function getNextDeliveryStatus(current: DeliveryStatus): DeliveryStatus | null {
  const idx = DELIVERY_WORKFLOW_STEPS.indexOf(current);
  if (idx === -1 || idx >= DELIVERY_WORKFLOW_STEPS.length - 1) return null;
  return DELIVERY_WORKFLOW_STEPS[idx + 1] ?? null;
}

export function computeSettlementMetrics(orders: DeliveryOrder[]) {
  const totalOrderAmount = orders.reduce((s, o) => s + o.orderValue, 0);
  const totalDeliveryCharge = orders.reduce((s, o) => s + o.deliveryCharge, 0);
  const merchantSettlement = totalOrderAmount - totalDeliveryCharge;
  const partnerEarnings = Math.round(totalDeliveryCharge * 0.75);
  const outstandingAmount = orders
    .filter((o) => !o.settled)
    .reduce((s, o) => s + o.orderValue, 0);

  return {
    totalOrderAmount,
    totalDeliveryCharge,
    merchantSettlement,
    partnerEarnings,
    outstandingAmount,
  };
}
