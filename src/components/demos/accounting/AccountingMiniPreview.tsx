import React, { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  INITIAL_VOUCHERS,
  computeAccountingReports,
  formatINR,
} from '@/components/demos/accounting/accountingEngine';
import { DashboardMetric, StatusIndicator } from '@/components/demos/shared/DashboardMetric';
import { DemoChart } from '@/components/demos/shared/DemoChart';

export const AccountingMiniPreview: React.FC = () => {
  const [tab, setTab] = useState<'dashboard' | 'ledger'>('dashboard');

  const reports = useMemo(() => computeAccountingReports(INITIAL_VOUCHERS), []);

  const chartData = [
    { label: 'Jan', primary: 260000, secondary: 145000 },
    { label: 'Feb', primary: 295000, secondary: 158000 },
    { label: 'Mar', primary: 325000, secondary: 172000 },
    {
      label: 'Apr',
      primary: reports.kpis.totalRevenue,
      secondary: reports.kpis.totalExpenses,
    },
  ];

  return (
    <div className="rounded-xl border border-border-corporate bg-white shadow-[0_10px_30px_-14px_rgba(12,22,56,0.12)] overflow-hidden">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 bg-[#F9F8FD] border-b border-border-corporate">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-graphite">
            ThinkinIT Accounting
          </span>
          <StatusIndicator label="Balanced" tone="success" />
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-md border border-border-corporate bg-white p-0.5">
            {(['dashboard', 'ledger'] as const).map((t) => (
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
            href="/demos/accounting/"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-graphite hover:bg-graphite-secondary text-white text-[11px] font-medium transition-colors"
          >
            <span>Try Accounting Demo</span>
            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="p-3.5 sm:p-4 space-y-3 bg-[#F9F8FD]/50">
        {tab === 'dashboard' ? (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              <DashboardMetric
                label="Total Revenue"
                value={formatINR(reports.kpis.totalRevenue)}
                tone="default"
              />
              <DashboardMetric
                label="Total Expenses"
                value={formatINR(reports.kpis.totalExpenses)}
                tone="default"
              />
              <div className="col-span-2 sm:col-span-1">
                <DashboardMetric
                  label="Net Profit"
                  value={formatINR(reports.kpis.netProfit)}
                  tone="success"
                />
              </div>
            </div>

            <DemoChart
              title="Income vs Expenses (Sample FY)"
              data={chartData}
              primaryLabel="Income"
              secondaryLabel="Expenses"
              formatValue={formatINR}
              heightClass="h-24"
            />
          </>
        ) : (
          <div className="rounded-lg border border-border-corporate bg-white overflow-hidden">
            <div className="px-3 py-2 bg-[#F9F8FD] border-b border-border-corporate flex items-center justify-between text-[11px] font-semibold text-graphite">
              <span>Recent Vouchers (Double-Entry)</span>
              <span className="text-muted-text font-normal">Concept Data</span>
            </div>
            <div className="divide-y divide-border-corporate">
              {INITIAL_VOUCHERS.slice(-4)
                .reverse()
                .map((v) => {
                  const amount = v.lines.reduce((s, l) => s + l.debit, 0);
                  return (
                    <div
                      key={v.id}
                      className="px-3 py-2 flex items-center justify-between gap-2 text-[11px]"
                    >
                      <div className="min-w-0">
                        <div className="font-medium text-graphite truncate">
                          {v.type} · {v.reference}
                        </div>
                        <div className="text-[10px] text-muted-text truncate">
                          {v.narration}
                        </div>
                      </div>
                      <span className="font-semibold text-graphite shrink-0">
                        {formatINR(amount)}
                      </span>
                    </div>
                  );
                })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
