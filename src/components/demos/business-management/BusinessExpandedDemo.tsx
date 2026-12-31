import React, { useMemo, useState } from 'react';
import {
  LayoutDashboard,
  Boxes,
  Package,
  ShoppingCart,
  Truck,
  Users,
  Building2,
  Receipt,
  BarChart3,
  Plus,
  Minus,
  Trash2,
  Search,
  CheckCircle2,
} from 'lucide-react';
import { SoftwareDemoFrame } from '@/components/demos/shared/SoftwareDemoFrame';
import { DashboardMetric, StatusIndicator } from '@/components/demos/shared/DashboardMetric';
import { DemoChart } from '@/components/demos/shared/DemoChart';
import { formatINR } from '@/components/demos/accounting/accountingEngine';
import {
  ERP_CUSTOMERS,
  ERP_SUPPLIERS,
  cloneInitialErpState,
  getStockStatus,
  type ErpState,
} from '@/components/demos/business-management/erpEngine';

type ErpSection =
  | 'dashboard'
  | 'inventory'
  | 'products'
  | 'sales'
  | 'purchases'
  | 'customers'
  | 'suppliers'
  | 'expenses'
  | 'reports';

const ERP_NAV: Array<{ id: ErpSection; label: string; icon: React.ReactNode }> = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-3.5 h-3.5" /> },
  { id: 'inventory', label: 'Inventory', icon: <Boxes className="w-3.5 h-3.5" /> },
  { id: 'products', label: 'Products', icon: <Package className="w-3.5 h-3.5" /> },
  { id: 'sales', label: 'Sales & POS', icon: <ShoppingCart className="w-3.5 h-3.5" /> },
  { id: 'purchases', label: 'Purchases', icon: <Truck className="w-3.5 h-3.5" /> },
  { id: 'customers', label: 'Customers', icon: <Users className="w-3.5 h-3.5" /> },
  { id: 'suppliers', label: 'Suppliers', icon: <Building2 className="w-3.5 h-3.5" /> },
  { id: 'expenses', label: 'Expenses', icon: <Receipt className="w-3.5 h-3.5" /> },
  { id: 'reports', label: 'Reports', icon: <BarChart3 className="w-3.5 h-3.5" /> },
];

export const BusinessExpandedDemo: React.FC = () => {
  const [erp, setErp] = useState<ErpState>(cloneInitialErpState);
  const [section, setSection] = useState<ErpSection>('dashboard');
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [lowStockOnly, setLowStockOnly] = useState(false);

  // POS Cart State
  const [cart, setCart] = useState<Record<string, number>>({});
  const [customerName, setCustomerName] = useState(ERP_CUSTOMERS[0]!.name);
  const [posNotice, setPosNotice] = useState('');

  // Purchase Entry State
  const [purchaseSkuId, setPurchaseSkuId] = useState('sku-2');
  const [purchaseQty, setPurchaseQty] = useState('10');
  const [purchaseSupplier, setPurchaseSupplier] = useState(ERP_SUPPLIERS[0]!.name);

  const handleReset = () => {
    setErp(cloneInitialErpState());
    setCart({});
    setPosNotice('');
    setSearch('');
    setCategoryFilter('All');
    setLowStockOnly(false);
  };

  const todaySales = useMemo(
    () =>
      erp.sales
        .filter((s) => s.date.startsWith('Today'))
        .reduce((sum, s) => sum + s.total, 0),
    [erp.sales],
  );

  const monthlyRevenue = useMemo(
    () => erp.sales.reduce((sum, s) => sum + s.total, 0) + 142500,
    [erp.sales],
  );

  const totalStockValue = useMemo(
    () => erp.products.reduce((sum, p) => sum + p.qty * p.purchasePrice, 0),
    [erp.products],
  );

  const lowStockProducts = useMemo(
    () => erp.products.filter((p) => getStockStatus(p) !== 'In Stock'),
    [erp.products],
  );

  const filteredProducts = useMemo(
    () =>
      erp.products.filter((p) => {
        const matchesSearch =
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.code.toLowerCase().includes(search.toLowerCase());
        const matchesCat = categoryFilter === 'All' || p.category === categoryFilter;
        const matchesLow = !lowStockOnly || getStockStatus(p) !== 'In Stock';
        return matchesSearch && matchesCat && matchesLow;
      }),
    [erp.products, search, categoryFilter, lowStockOnly],
  );

  const adjustStock = (id: string, delta: number) => {
    setErp((prev) => ({
      ...prev,
      products: prev.products.map((p) =>
        p.id === id ? { ...p, qty: Math.max(0, p.qty + delta) } : p,
      ),
    }));
  };

  const addToCart = (id: string) => {
    const prod = erp.products.find((p) => p.id === id);
    if (!prod) return;
    const current = cart[id] ?? 0;
    if (current + 1 > prod.qty) {
      setPosNotice(`Cannot exceed available stock (${prod.qty}) for ${prod.name}.`);
      return;
    }
    setPosNotice('');
    setCart((prev) => ({ ...prev, [id]: current + 1 }));
  };

  const updateCartQty = (id: string, qty: number) => {
    const prod = erp.products.find((p) => p.id === id);
    if (!prod) return;
    if (qty <= 0) {
      const copy = { ...cart };
      delete copy[id];
      setCart(copy);
      return;
    }
    if (qty > prod.qty) {
      setPosNotice(`Maximum available stock for ${prod.name} is ${prod.qty}.`);
      return;
    }
    setPosNotice('');
    setCart((prev) => ({ ...prev, [id]: qty }));
  };

  const cartItems = useMemo(
    () =>
      Object.entries(cart)
        .map(([id, qty]) => {
          const product = erp.products.find((p) => p.id === id);
          return product ? { product, qty } : null;
        })
        .filter((x): x is { product: ErpState['products'][number]; qty: number } => x !== null),
    [cart, erp.products],
  );

  const cartTotal = cartItems.reduce(
    (sum, item) => sum + item.product.sellingPrice * item.qty,
    0,
  );

  const completeSimulatedSale = () => {
    if (cartItems.length === 0) return;
    const totalCount = cartItems.reduce((s, i) => s + i.qty, 0);
    const summary = cartItems.map((i) => `${i.product.name.split(' ')[0]} (${i.qty})`).join(', ');

    setErp((prev) => ({
      ...prev,
      products: prev.products.map((p) => {
        const sold = cart[p.id] ?? 0;
        return sold > 0 ? { ...p, qty: Math.max(0, p.qty - sold) } : p;
      }),
      sales: [
        {
          id: `SAL-${410 + prev.sales.length}`,
          date: 'Today, Just now',
          customer: customerName,
          itemsSummary: summary,
          itemCount: totalCount,
          total: cartTotal,
        },
        ...prev.sales,
      ],
    }));

    setCart({});
    setPosNotice(`Simulated bill completed (${formatINR(cartTotal)}). Inventory & revenue updated.`);
  };

  const recordPurchase = (e: React.FormEvent) => {
    e.preventDefault();
    const qty = Math.max(1, Number(purchaseQty) || 0);
    const prod = erp.products.find((p) => p.id === purchaseSkuId);
    if (!prod || qty <= 0) return;

    setErp((prev) => ({
      ...prev,
      products: prev.products.map((p) =>
        p.id === purchaseSkuId ? { ...p, qty: p.qty + qty } : p,
      ),
      purchases: [
        {
          id: `PO-${813 + prev.purchases.length}`,
          date: 'Today, Just now',
          supplier: purchaseSupplier,
          productName: prod.name,
          qty,
          totalCost: qty * prod.purchasePrice,
          status: 'Received',
        },
        ...prev.purchases,
      ],
    }));
  };

  const chartData = [
    { label: 'Mon', primary: 11200 },
    { label: 'Tue', primary: 14600 },
    { label: 'Wed', primary: 12900 },
    { label: 'Thu', primary: 16400 },
    { label: 'Today', primary: todaySales },
  ];

  return (
    <SoftwareDemoFrame
      title="ThinkinIT Business Manager — Concept Demo"
      subtitle="Malabar Spice & Provisions (Fictional Retail ERP) · Inventory, POS & Purchases"
      onReset={handleReset}
    >
      <div className="flex flex-col lg:flex-row min-h-[540px]">
        <aside className="border-b lg:border-b-0 lg:border-r border-border-corporate bg-[#F9F8FD] lg:w-52 shrink-0 p-2 flex lg:flex-col gap-1 overflow-x-auto lg:overflow-x-visible">
          {ERP_NAV.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSection(item.id)}
              className={`flex items-center gap-2 px-2.5 py-1.5 rounded-md text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                section === item.id
                  ? 'bg-graphite text-white'
                  : 'text-secondary-text hover:bg-brand-mist hover:text-graphite'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </aside>

        <div className="flex-1 p-4 sm:p-5 bg-white space-y-4 overflow-x-hidden">
          {section === 'dashboard' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                <DashboardMetric label="Today's Sales" value={formatINR(todaySales)} tone="violet" />
                <DashboardMetric label="Monthly Revenue" value={formatINR(monthlyRevenue)} />
                <DashboardMetric label="Stock Value" value={formatINR(totalStockValue)} />
                <DashboardMetric
                  label="Low-Stock Items"
                  value={String(lowStockProducts.length)}
                  tone={lowStockProducts.length > 0 ? 'warning' : 'success'}
                />
                <DashboardMetric
                  label="Pending POs"
                  value={String(erp.purchases.filter((p) => p.status === 'Pending').length)}
                />
                <DashboardMetric label="Receivables" value={formatINR(erp.receivables)} />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div className="lg:col-span-7">
                  <DemoChart
                    title="Sales Trend (Sample Retail Store)"
                    data={chartData}
                    primaryLabel="Daily Sales"
                    formatValue={formatINR}
                  />
                </div>
                <div className="lg:col-span-5 rounded-lg border border-border-corporate overflow-hidden">
                  <div className="px-3.5 py-2.5 bg-[#F9F8FD] border-b border-border-corporate text-xs font-semibold text-graphite">
                    Best-Selling &amp; Stock Watch
                  </div>
                  <div className="divide-y divide-border-corporate">
                    {erp.products.slice(0, 5).map((p) => {
                      const status = getStockStatus(p);
                      return (
                        <div
                          key={p.id}
                          className="px-3.5 py-2 flex items-center justify-between gap-2 text-xs"
                        >
                          <div className="min-w-0">
                            <div className="font-medium text-graphite truncate">{p.name}</div>
                            <div className="text-[10px] text-muted-text">
                              {p.qty} units · {formatINR(p.sellingPrice)}
                            </div>
                          </div>
                          <StatusIndicator
                            label={status}
                            tone={status === 'In Stock' ? 'success' : 'warning'}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {(section === 'inventory' || section === 'products') && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="relative flex-1 min-w-[180px] max-w-xs">
                  <Search className="w-3.5 h-3.5 text-muted-text absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search SKU or product..."
                    className="w-full rounded-md border border-border-corporate pl-8 pr-3 py-1.5 text-xs text-graphite"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    aria-label="Filter category"
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="rounded-md border border-border-corporate bg-white px-2.5 py-1.5 text-xs text-graphite"
                  >
                    <option value="All">All Categories</option>
                    <option value="Spices">Spices</option>
                    <option value="Beverages">Beverages</option>
                    <option value="Oils & Wellness">Oils &amp; Wellness</option>
                    <option value="Dry Goods">Dry Goods</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => setLowStockOnly((v) => !v)}
                    className={`px-2.5 py-1.5 rounded-md border text-xs font-medium cursor-pointer ${
                      lowStockOnly
                        ? 'bg-amber-50 border-amber-300 text-[#92400E]'
                        : 'bg-white border-border-corporate text-secondary-text'
                    }`}
                  >
                    Low Stock Only
                  </button>
                </div>
              </div>

              <div className="rounded-lg border border-border-corporate overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#F9F8FD] border-b border-border-corporate text-muted-text">
                    <tr>
                      <th className="px-3 py-2 font-semibold">Code</th>
                      <th className="px-3 py-2 font-semibold">Product</th>
                      <th className="px-3 py-2 font-semibold">Category</th>
                      <th className="px-3 py-2 font-semibold text-right">Buy / Sell</th>
                      <th className="px-3 py-2 font-semibold text-right">Qty</th>
                      <th className="px-3 py-2 font-semibold">Status</th>
                      <th className="px-3 py-2 font-semibold text-right">Adjust</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-corporate">
                    {filteredProducts.map((p) => {
                      const status = getStockStatus(p);
                      return (
                        <tr key={p.id}>
                          <td className="px-3 py-2 text-muted-text">{p.code}</td>
                          <td className="px-3 py-2 font-medium text-graphite">{p.name}</td>
                          <td className="px-3 py-2 text-secondary-text">{p.category}</td>
                          <td className="px-3 py-2 text-right text-secondary-text">
                            {formatINR(p.purchasePrice)} / {formatINR(p.sellingPrice)}
                          </td>
                          <td className="px-3 py-2 text-right font-bold text-graphite">{p.qty}</td>
                          <td className="px-3 py-2">
                            <StatusIndicator
                              label={status}
                              tone={
                                status === 'In Stock'
                                  ? 'success'
                                  : status === 'Low Stock'
                                    ? 'warning'
                                    : 'danger'
                              }
                            />
                          </td>
                          <td className="px-3 py-2 text-right">
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => adjustStock(p.id, -1)}
                                aria-label={`Decrease ${p.name} stock`}
                                className="p-1 rounded border border-border-corporate hover:bg-brand-mist cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <button
                                type="button"
                                onClick={() => adjustStock(p.id, 5)}
                                aria-label={`Add 5 units to ${p.name}`}
                                className="px-1.5 py-0.5 rounded border border-border-corporate hover:bg-brand-mist text-[10px] font-semibold cursor-pointer"
                              >
                                +5
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {section === 'sales' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              {/* Product Picker */}
              <div className="lg:col-span-7 space-y-3">
                <h3 className="text-xs sm:text-sm font-bold text-graphite">
                  Simulated POS Billing — Select Products
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {erp.products.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      disabled={p.qty <= 0}
                      onClick={() => addToCart(p.id)}
                      className="text-left rounded-lg border border-border-corporate p-3 hover:border-brand-violet bg-white disabled:opacity-50 cursor-pointer transition-colors"
                    >
                      <div className="flex justify-between items-start gap-2">
                        <span className="text-xs font-semibold text-graphite">{p.name}</span>
                        <span className="text-xs font-bold text-brand-violet">
                          {formatINR(p.sellingPrice)}
                        </span>
                      </div>
                      <div className="mt-1 text-[10px] text-muted-text">
                        Available: {p.qty} units · Click to add
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Bill Cart */}
              <div className="lg:col-span-5 rounded-lg border border-border-corporate bg-[#F9F8FD] p-3.5 space-y-3 flex flex-col justify-between">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-graphite">Current Sample Bill</h4>
                    <select
                      aria-label="Select customer"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="rounded border border-border-corporate bg-white px-2 py-1 text-[11px] text-graphite max-w-[165px]"
                    >
                      {ERP_CUSTOMERS.map((c) => (
                        <option key={c.name} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {posNotice && (
                    <div className="rounded bg-emerald-50 border border-emerald-200 px-2.5 py-2 text-[11px] text-[#027A48] flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>{posNotice}</span>
                    </div>
                  )}

                  {cartItems.length === 0 ? (
                    <p className="text-xs text-muted-text py-6 text-center">
                      Select products on the left to build a sample bill.
                    </p>
                  ) : (
                    <div className="divide-y divide-border-corporate rounded border border-border-corporate bg-white">
                      {cartItems.map(({ product, qty }) => (
                        <div key={product.id} className="p-2.5 flex items-center justify-between gap-2 text-xs">
                          <div className="min-w-0">
                            <div className="font-medium text-graphite truncate">{product.name}</div>
                            <div className="text-[10px] text-muted-text">
                              {formatINR(product.sellingPrice)} × {qty}
                            </div>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => updateCartQty(product.id, qty - 1)}
                              className="p-1 rounded border border-border-corporate cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-5 text-center font-semibold">{qty}</span>
                            <button
                              type="button"
                              onClick={() => updateCartQty(product.id, qty + 1)}
                              className="p-1 rounded border border-border-corporate cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => updateCartQty(product.id, 0)}
                              className="p-1 text-muted-text hover:text-[#B42318] cursor-pointer"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-2 border-t border-border-corporate space-y-2.5">
                  <div className="flex justify-between text-xs font-bold text-graphite">
                    <span>Bill Total</span>
                    <span>{formatINR(cartTotal)}</span>
                  </div>
                  <button
                    type="button"
                    disabled={cartItems.length === 0}
                    onClick={completeSimulatedSale}
                    className="w-full py-2 rounded-md bg-graphite hover:bg-graphite-secondary disabled:opacity-40 text-white text-xs font-semibold cursor-pointer"
                  >
                    Complete Simulated Sale
                  </button>
                </div>
              </div>
            </div>
          )}

          {section === 'purchases' && (
            <div className="space-y-4">
              <form
                onSubmit={recordPurchase}
                className="rounded-lg border border-border-corporate bg-[#F9F8FD] p-3.5 grid grid-cols-1 sm:grid-cols-4 gap-2.5 items-end"
              >
                <div>
                  <label className="block text-[10px] font-semibold text-graphite mb-1">
                    Product
                  </label>
                  <select
                    value={purchaseSkuId}
                    onChange={(e) => setPurchaseSkuId(e.target.value)}
                    className="w-full rounded border border-border-corporate bg-white px-2 py-1.5 text-xs"
                  >
                    {erp.products.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-semibold text-graphite mb-1">
                    Supplier
                  </label>
                  <select
                    value={purchaseSupplier}
                    onChange={(e) => setPurchaseSupplier(e.target.value)}
                    className="w-full rounded border border-border-corporate bg-white px-2 py-1.5 text-xs"
                  >
                    {ERP_SUPPLIERS.map((s) => (
                      <option key={s.name} value={s.name}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-semibold text-graphite mb-1">
                    Quantity
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={purchaseQty}
                    onChange={(e) => setPurchaseQty(e.target.value)}
                    className="w-full rounded border border-border-corporate bg-white px-2 py-1.5 text-xs"
                  />
                </div>
                <button
                  type="submit"
                  className="py-1.5 px-3 rounded-md bg-graphite hover:bg-graphite-secondary text-white text-xs font-semibold cursor-pointer"
                >
                  Record Purchase (+Stock)
                </button>
              </form>

              <div className="rounded-lg border border-border-corporate overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#F9F8FD] border-b border-border-corporate text-muted-text">
                    <tr>
                      <th className="px-3 py-2 font-semibold">PO #</th>
                      <th className="px-3 py-2 font-semibold">Supplier</th>
                      <th className="px-3 py-2 font-semibold">Item</th>
                      <th className="px-3 py-2 font-semibold text-right">Qty</th>
                      <th className="px-3 py-2 font-semibold text-right">Cost</th>
                      <th className="px-3 py-2 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-corporate">
                    {erp.purchases.map((po) => (
                      <tr key={po.id}>
                        <td className="px-3 py-2 font-semibold text-graphite">{po.id}</td>
                        <td className="px-3 py-2">{po.supplier}</td>
                        <td className="px-3 py-2">{po.productName}</td>
                        <td className="px-3 py-2 text-right font-semibold">{po.qty}</td>
                        <td className="px-3 py-2 text-right">{formatINR(po.totalCost)}</td>
                        <td className="px-3 py-2">
                          <StatusIndicator
                            label={po.status}
                            tone={po.status === 'Received' ? 'success' : 'warning'}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {section === 'customers' && (
            <div className="rounded-lg border border-border-corporate overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F9F8FD] border-b border-border-corporate text-muted-text">
                  <tr>
                    <th className="px-3 py-2 font-semibold">Customer</th>
                    <th className="px-3 py-2 font-semibold">Location</th>
                    <th className="px-3 py-2 font-semibold text-right">Receivable Balance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-corporate">
                  {ERP_CUSTOMERS.map((c) => (
                    <tr key={c.name}>
                      <td className="px-3 py-2 font-medium text-graphite">{c.name}</td>
                      <td className="px-3 py-2 text-secondary-text">{c.city}</td>
                      <td className="px-3 py-2 text-right font-semibold text-graphite">
                        {formatINR(c.balance)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {section === 'suppliers' && (
            <div className="rounded-lg border border-border-corporate overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F9F8FD] border-b border-border-corporate text-muted-text">
                  <tr>
                    <th className="px-3 py-2 font-semibold">Supplier</th>
                    <th className="px-3 py-2 font-semibold">Category</th>
                    <th className="px-3 py-2 font-semibold text-right">Payable Balance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-corporate">
                  {ERP_SUPPLIERS.map((s) => (
                    <tr key={s.name}>
                      <td className="px-3 py-2 font-medium text-graphite">{s.name}</td>
                      <td className="px-3 py-2 text-secondary-text">{s.category}</td>
                      <td className="px-3 py-2 text-right font-semibold text-graphite">
                        {formatINR(s.payable)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {section === 'expenses' && (
            <div className="space-y-3">
              <DashboardMetric
                label="Monthly Operating Expenses (Sample)"
                value={formatINR(erp.expensesTotal)}
              />
              <div className="rounded-lg border border-border-corporate divide-y divide-border-corporate text-xs">
                {[
                  ['Storefront Rent & Utilities', 18500],
                  ['Packaging & Labelling Supplies', 7900],
                  ['Local Freight & Dispatch', 12000],
                ].map(([label, amt]) => (
                  <div key={String(label)} className="px-3.5 py-2.5 flex justify-between">
                    <span className="text-graphite">{label}</span>
                    <span className="font-semibold text-graphite">{formatINR(Number(amt))}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {section === 'reports' && (
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-graphite">Recent Sales &amp; Stock Summary</h3>
              <div className="rounded-lg border border-border-corporate overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#F9F8FD] border-b border-border-corporate text-muted-text">
                    <tr>
                      <th className="px-3 py-2 font-semibold">Invoice</th>
                      <th className="px-3 py-2 font-semibold">Customer</th>
                      <th className="px-3 py-2 font-semibold">Items</th>
                      <th className="px-3 py-2 font-semibold text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-corporate">
                    {erp.sales.map((s) => (
                      <tr key={s.id}>
                        <td className="px-3 py-2 font-semibold text-graphite">{s.id}</td>
                        <td className="px-3 py-2">{s.customer}</td>
                        <td className="px-3 py-2 text-secondary-text">{s.itemsSummary}</td>
                        <td className="px-3 py-2 text-right font-semibold text-graphite">
                          {formatINR(s.total)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </SoftwareDemoFrame>
  );
};
