export interface ErpProduct {
  id: string;
  code: string;
  name: string;
  category: 'Spices' | 'Beverages' | 'Oils & Wellness' | 'Dry Goods';
  qty: number;
  purchasePrice: number;
  sellingPrice: number;
  reorderLevel: number;
}

export interface ErpSale {
  id: string;
  date: string;
  customer: string;
  itemsSummary: string;
  itemCount: number;
  total: number;
}

export interface ErpPurchase {
  id: string;
  date: string;
  supplier: string;
  productName: string;
  qty: number;
  totalCost: number;
  status: 'Received' | 'Pending';
}

export interface ErpState {
  products: ErpProduct[];
  sales: ErpSale[];
  purchases: ErpPurchase[];
  receivables: number;
  expensesTotal: number;
}

export function getStockStatus(p: ErpProduct): 'In Stock' | 'Low Stock' | 'Out of Stock' {
  if (p.qty <= 0) return 'Out of Stock';
  if (p.qty <= p.reorderLevel) return 'Low Stock';
  return 'In Stock';
}

export const INITIAL_ERP_STATE: ErpState = {
  products: [
    {
      id: 'sku-1',
      code: 'MSP-101',
      name: 'Wayanad Green Cardamom (500g)',
      category: 'Spices',
      qty: 42,
      purchasePrice: 920,
      sellingPrice: 1250,
      reorderLevel: 15,
    },
    {
      id: 'sku-2',
      code: 'MSP-102',
      name: 'Malabar Black Pepper (1kg)',
      category: 'Spices',
      qty: 11,
      purchasePrice: 540,
      sellingPrice: 740,
      reorderLevel: 15,
    },
    {
      id: 'sku-3',
      code: 'MSP-204',
      name: 'Arabica Estate Roast Coffee (500g)',
      category: 'Beverages',
      qty: 28,
      purchasePrice: 310,
      sellingPrice: 460,
      reorderLevel: 12,
    },
    {
      id: 'sku-4',
      code: 'MSP-301',
      name: 'Cold-Pressed Virgin Coconut Oil (1L)',
      category: 'Oils & Wellness',
      qty: 8,
      purchasePrice: 340,
      sellingPrice: 490,
      reorderLevel: 10,
    },
    {
      id: 'sku-5',
      code: 'MSP-402',
      name: 'Wild Forest Honey (500g)',
      category: 'Dry Goods',
      qty: 34,
      purchasePrice: 280,
      sellingPrice: 420,
      reorderLevel: 12,
    },
    {
      id: 'sku-6',
      code: 'MSP-108',
      name: 'Alleppey Turmeric Powder (500g)',
      category: 'Spices',
      qty: 6,
      purchasePrice: 145,
      sellingPrice: 230,
      reorderLevel: 10,
    },
  ],
  sales: [
    {
      id: 'SAL-409',
      date: 'Today, 11:20 AM',
      customer: 'Kairali Supermart (Sample)',
      itemsSummary: 'Cardamom (4), Black Pepper (6)',
      itemCount: 10,
      total: 9440,
    },
    {
      id: 'SAL-408',
      date: 'Today, 09:45 AM',
      customer: 'Hillview Homestay Kitchen',
      itemsSummary: 'Estate Coffee (5), Virgin Coconut Oil (4)',
      itemCount: 9,
      total: 4260,
    },
    {
      id: 'SAL-407',
      date: 'Yesterday',
      customer: 'Walk-in Retail Counter',
      itemsSummary: 'Wild Forest Honey (3), Turmeric (4)',
      itemCount: 7,
      total: 2180,
    },
  ],
  purchases: [
    {
      id: 'PO-812',
      date: 'Today',
      supplier: 'Highrange Spice Growers Co-op',
      productName: 'Malabar Black Pepper (1kg)',
      qty: 20,
      totalCost: 10800,
      status: 'Pending',
    },
    {
      id: 'PO-811',
      date: '2 days ago',
      supplier: 'Sahyadri Coffee Estate',
      productName: 'Arabica Estate Roast Coffee (500g)',
      qty: 30,
      totalCost: 9300,
      status: 'Received',
    },
  ],
  receivables: 24800,
  expensesTotal: 38400,
};

export const ERP_CUSTOMERS = [
  { name: 'Kairali Supermart (Sample)', city: 'Kalpetta', balance: 12400 },
  { name: 'Hillview Homestay Kitchen', city: 'Vythiri', balance: 8200 },
  { name: 'Malabar Grocers', city: 'Sulthan Bathery', balance: 4200 },
  { name: 'Walk-in Retail Counter', city: 'Storefront', balance: 0 },
];

export const ERP_SUPPLIERS = [
  { name: 'Highrange Spice Growers Co-op', category: 'Spices', payable: 18500 },
  { name: 'Sahyadri Coffee Estate', category: 'Beverages', payable: 9300 },
  { name: 'Kerala Coconut Producers', category: 'Oils & Wellness', payable: 6400 },
];

export function cloneInitialErpState(): ErpState {
  return {
    products: INITIAL_ERP_STATE.products.map((p) => ({ ...p })),
    sales: INITIAL_ERP_STATE.sales.map((s) => ({ ...s })),
    purchases: INITIAL_ERP_STATE.purchases.map((p) => ({ ...p })),
    receivables: INITIAL_ERP_STATE.receivables,
    expensesTotal: INITIAL_ERP_STATE.expensesTotal,
  };
}
