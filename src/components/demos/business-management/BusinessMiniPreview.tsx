import React, { useState } from 'react';
import { ArrowUpRight, AlertTriangle } from 'lucide-react';
import {
  INITIAL_ERP_STATE,
  getStockStatus,
} from '@/components/demos/business-management/erpEngine';
import { formatINR } from '@/components/demos/accounting/accountingEngine';
import { DashboardMetric, StatusIndicator } from '@/components/demos/shared/DashboardMetric';
import { DemoChart } from '@/components/demos/shared/DemoChart';

export const BusinessMiniPreview: React.FC = () => {
  const [tab, setTab] = useState<'dashboard' | 'inventory'>('dashboard');

  const todaySales = INITIAL_ERP_STATE.sales
    .filter((s) => s.date.startsWith('Today'))
    .reduce((sum, s) => sum + s.total, 0);
  const stockValue = INITIAL_ERP_STATE.products.reduce(
    (sum, p) => sum + p.qty * p.purchasePrice,
    0,
  );
  const lowStockCount = INITIAL_ERP_STATE.products.filter(
    (p) => getStockStatus(p) !== 'In Stock',
  ).length;

  const chartData = [
    { label: 'Mon', primary: 11200 },
    { label: 'Tue', primary: 14600 },
    { label: 'Wed', primary: 12900 },
    { label: 'Thu', primary: 16400 },
    { label: 'Fri', primary: todaySales },
  ];

  return (
    <div className="rounded-xl border border-border-corporate bg-white shadow-[0_10px_30px_-14px_rgba(12,22,56,0.12)] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 bg-[#F9F8FD] border-b border-border-corporate">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-graphite">
            ThinkinIT Business Manager
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-[10px] font-semibold text-[#92400E]">
            <AlertTriangle className="w-2.5 h-2.5" aria-hidden="true" />
            {lowStockCount} Low Stock
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-md border border-border-corporate bg-white p-0.5">
            {(['dashboard', 'inventory'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`px-2 py-1 rounded text-[11px] font-medium capitalize cursor-pointer transition-colors ${
                  tab === t ? 'bg-graphite text-white' : 'text-secondary-text hover:text-graphite'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <a
            href="/demos/business-management/"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-graphite hover:bg-graphite-secondary text-white text-[11px] font-medium transition-colors"
          >
            <span>Try Business Management Demo</span>
            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="p-3.5 sm:p-4 space-y-3 bg-[#F9F8FD]/50">
        {tab === 'dashboard' ? (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              <DashboardMetric
                label="Today's Sales"
                value={formatINR(todaySales)}
                tone="violet"
              />
              <DashboardMetric
                label="Total Stock Value"
                value={formatINR(stockValue)}
              />
              <div className="col-span-2 sm:col-span-1">
                <DashboardMetric
                  label="Receivables"
                  value={formatINR(INITIAL_ERP_STATE.receivables)}
                />
              </div>
            </div>

            <DemoChart
              title="Weekly Sales Trend (Sample Store)"
              data={chartData}
              primaryLabel="Sales"
              formatValue={formatINR}
              heightClass="h-24"
            />
          </>
        ) : (
          <div className="rounded-lg border border-border-corporate bg-white overflow-x-auto">
            <table className="w-full text-left text-[11px]">
              <thead className="bg-[#F9F8FD] border-b border-border-corporate text-muted-text">
                <tr>
                  <th className="px-3 py-2 font-semibold">SKU</th>
                  <th className="px-3 py-2 font-semibold">Product</th>
                  <th className="px-3 py-2 font-semibold text-right">Qty</th>
                  <th className="px-3 py-2 font-semibold text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-corporate">
                {INITIAL_ERP_STATE.products.slice(0, 4).map((p) => {
                  const status = getStockStatus(p);
                  return (
                    <tr key={p.id}>
                      <td className="px-3 py-2 font-medium text-muted-text">{p.code}</td>
                      <td className="px-3 py-2 font-medium text-graphite">{p.name}</td>
                      <td className="px-3 py-2 text-right font-semibold text-graphite">{p.qty}</td>
                      <td className="px-3 py-2 text-right">
                        <StatusIndicator
                          label={status}
                          tone={status === 'In Stock' ? 'success' : 'warning'}
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
