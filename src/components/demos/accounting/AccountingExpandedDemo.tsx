import React, { useMemo, useState } from 'react';
import {
  LayoutDashboard,
  ListTree,
  ArrowLeftRight,
  Wallet,
  Landmark,
  Receipt,
  ShoppingBag,
  BookOpen,
  Scale,
  TrendingUp,
  FileSpreadsheet,
  Plus,
  Menu,
  X,
  AlertCircle,
} from 'lucide-react';
import { SoftwareDemoFrame } from '@/components/demos/shared/SoftwareDemoFrame';
import { DashboardMetric, StatusIndicator } from '@/components/demos/shared/DashboardMetric';
import { DemoChart } from '@/components/demos/shared/DemoChart';
import {
  CHART_OF_ACCOUNTS,
  INITIAL_VOUCHERS,
  computeAccountingReports,
  formatINR,
  type Voucher,
  type VoucherType,
} from '@/components/demos/accounting/accountingEngine';

type AccountingSection =
  | 'dashboard'
  | 'coa'
  | 'transactions'
  | 'cash-book'
  | 'bank-book'
  | 'sales'
  | 'purchases'
  | 'ledger'
  | 'trial-balance'
  | 'pnl'
  | 'balance-sheet';

const NAV_ITEMS: Array<{ id: AccountingSection; label: string; icon: React.ReactNode }> = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-3.5 h-3.5" /> },
  { id: 'coa', label: 'Chart of Accounts', icon: <ListTree className="w-3.5 h-3.5" /> },
  { id: 'transactions', label: 'Transactions', icon: <ArrowLeftRight className="w-3.5 h-3.5" /> },
  { id: 'cash-book', label: 'Cash Book', icon: <Wallet className="w-3.5 h-3.5" /> },
  { id: 'bank-book', label: 'Bank Book', icon: <Landmark className="w-3.5 h-3.5" /> },
  { id: 'sales', label: 'Sales', icon: <Receipt className="w-3.5 h-3.5" /> },
  { id: 'purchases', label: 'Purchases', icon: <ShoppingBag className="w-3.5 h-3.5" /> },
  { id: 'ledger', label: 'General Ledger', icon: <BookOpen className="w-3.5 h-3.5" /> },
  { id: 'trial-balance', label: 'Trial Balance', icon: <Scale className="w-3.5 h-3.5" /> },
  { id: 'pnl', label: 'Profit & Loss', icon: <TrendingUp className="w-3.5 h-3.5" /> },
  { id: 'balance-sheet', label: 'Balance Sheet', icon: <FileSpreadsheet className="w-3.5 h-3.5" /> },
];

export const AccountingExpandedDemo: React.FC = () => {
  const [vouchers, setVouchers] = useState<Voucher[]>(() => [...INITIAL_VOUCHERS]);
  const [activeSection, setActiveSection] = useState<AccountingSection>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [period, setPeriod] = useState<'FY 2026–27 (Apr)' | 'Q1 Summary'>('FY 2026–27 (Apr)');
  const [showVoucherForm, setShowVoucherForm] = useState(false);

  // Voucher Entry state
  const [vType, setVType] = useState<VoucherType>('Receipt');
  const [debitAccountId, setDebitAccountId] = useState('bank');
  const [creditAccountId, setCreditAccountId] = useState('sales');
  const [debitAmount, setDebitAmount] = useState('25000');
  const [creditAmount, setCreditAmount] = useState('25000');
  const [narration, setNarration] = useState('Sample customer receipt entry');
  const [formError, setFormError] = useState('');

  const reports = useMemo(() => computeAccountingReports(vouchers), [vouchers]);

  const accountNameMap = useMemo(
    () => new Map(CHART_OF_ACCOUNTS.map((a) => [a.id, `${a.code} · ${a.name}`])),
    [],
  );

  const handleReset = () => {
    setVouchers([...INITIAL_VOUCHERS]);
    setActiveSection('dashboard');
    setShowVoucherForm(false);
    setFormError('');
  };

  const handlePostVoucher = (e: React.FormEvent) => {
    e.preventDefault();
    const dAmt = Number(debitAmount);
    const cAmt = Number(creditAmount);

    if (!Number.isFinite(dAmt) || !Number.isFinite(cAmt) || dAmt <= 0 || cAmt <= 0) {
      setFormError('Enter valid positive debit and credit amounts.');
      return;
    }
    if (dAmt !== cAmt) {
      setFormError('Unbalanced entry: Total Debit must equal Total Credit.');
      return;
    }
    if (debitAccountId === creditAccountId) {
      setFormError('Debit and Credit accounts must be different.');
      return;
    }

    const nextNum = 1001 + vouchers.length;
    const newVoucher: Voucher = {
      id: `V-${nextNum}`,
      date: '2026-04-30',
      type: vType,
      reference: `${vType.slice(0, 3).toUpperCase()}-${nextNum}`,
      narration: narration.trim() || `${vType} sample voucher`,
      lines: [
        { accountId: debitAccountId, debit: dAmt, credit: 0 },
        { accountId: creditAccountId, debit: 0, credit: cAmt },
      ],
    };

    setVouchers((prev) => [...prev, newVoucher]);
    setFormError('');
    setShowVoucherForm(false);
  };

  const chartData = [
    { label: 'Jan', primary: 260000, secondary: 145000 },
    { label: 'Feb', primary: 295000, secondary: 158000 },
    { label: 'Mar', primary: 325000, secondary: 172000 },
    {
      label: 'Apr (Live)',
      primary: reports.kpis.totalRevenue,
      secondary: reports.kpis.totalExpenses,
    },
  ];

  const filterVouchersByAccount = (accountId: string) =>
    vouchers.filter((v) => v.lines.some((l) => l.accountId === accountId));

  return (
    <SoftwareDemoFrame
      title="ThinkinIT Accounting — Concept Demo"
      subtitle="Double-entry ledger & financial reporting · Sample data in INR (₹)"
      onReset={handleReset}
      toolbarRight={
        <div className="flex items-center gap-2">
          <select
            aria-label="Financial period"
            value={period}
            onChange={(e) => setPeriod(e.target.value as typeof period)}
            className="rounded-md border border-border-corporate bg-white px-2 py-1 text-[11px] font-medium text-graphite"
          >
            <option value="FY 2026–27 (Apr)">FY 2026–27 (Apr)</option>
            <option value="Q1 Summary">Q1 Summary</option>
          </select>
          <button
            type="button"
            onClick={() => {
              setShowVoucherForm((v) => !v);
              setFormError('');
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-graphite hover:bg-graphite-secondary text-white text-[11px] font-medium cursor-pointer transition-colors"
          >
            <Plus className="w-3 h-3" aria-hidden="true" />
            <span>New Voucher</span>
          </button>
        </div>
      }
    >
      <div className="flex flex-col lg:flex-row min-h-[540px]">
        {/* Collapsible Sidebar */}
        <aside
          className={`border-b lg:border-b-0 lg:border-r border-border-corporate bg-[#F9F8FD] shrink-0 transition-all ${
            sidebarOpen ? 'lg:w-56' : 'lg:w-14'
          }`}
        >
          <div className="flex items-center justify-between px-3 py-2.5 border-b border-border-corporate">
            {sidebarOpen && (
              <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-text">
                Modules
              </span>
            )}
            <button
              type="button"
              onClick={() => setSidebarOpen((v) => !v)}
              aria-label={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
              className="p-1 rounded hover:bg-brand-mist text-graphite cursor-pointer"
            >
              {sidebarOpen ? <X className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
            </button>
          </div>

          <nav
            className="p-2 flex lg:flex-col gap-1 overflow-x-auto lg:overflow-x-visible"
            aria-label="Accounting modules"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveSection(item.id)}
                  className={`flex items-center gap-2 px-2.5 py-1.5 rounded-md text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                    active
                      ? 'bg-graphite text-white'
                      : 'text-secondary-text hover:bg-brand-mist hover:text-graphite'
                  }`}
                  title={item.label}
                >
                  {item.icon}
                  {sidebarOpen && <span>{item.label}</span>}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Workspace */}
        <div className="flex-1 p-4 sm:p-5 bg-white space-y-4 overflow-x-hidden">
          {/* Interactive Voucher Entry Drawer */}
          {showVoucherForm && (
            <form
              onSubmit={handlePostVoucher}
              className="rounded-xl border border-brand-violet/40 bg-[#F4F2FB]/70 p-4 space-y-3"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xs sm:text-sm font-bold text-graphite">
                  Post Double-Entry Sample Voucher
                </h3>
                <StatusIndicator
                  label={
                    Number(debitAmount) === Number(creditAmount) && Number(debitAmount) > 0
                      ? 'Debit = Credit (Balanced)'
                      : 'Check Balance'
                  }
                  tone={
                    Number(debitAmount) === Number(creditAmount) && Number(debitAmount) > 0
                      ? 'success'
                      : 'warning'
                  }
                />
              </div>

              {formError && (
                <div className="flex items-center gap-2 rounded-md bg-red-50 border border-red-200 px-3 py-2 text-xs text-[#B42318]">
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{formError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
                <div>
                  <label className="block text-[10px] font-semibold text-graphite mb-1">
                    Voucher Type
                  </label>
                  <select
                    value={vType}
                    onChange={(e) => setVType(e.target.value as VoucherType)}
                    className="w-full rounded border border-border-corporate bg-white px-2 py-1.5 text-xs text-graphite"
                  >
                    {(['Receipt', 'Payment', 'Contra', 'Journal', 'Sales', 'Purchase'] as VoucherType[]).map(
                      (t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ),
                    )}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-graphite mb-1">
                    Debit Account
                  </label>
                  <select
                    value={debitAccountId}
                    onChange={(e) => setDebitAccountId(e.target.value)}
                    className="w-full rounded border border-border-corporate bg-white px-2 py-1.5 text-xs text-graphite"
                  >
                    {CHART_OF_ACCOUNTS.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.code} · {a.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-graphite mb-1">
                    Debit Amount (₹)
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={debitAmount}
                    onChange={(e) => setDebitAmount(e.target.value)}
                    className="w-full rounded border border-border-corporate bg-white px-2 py-1.5 text-xs text-graphite"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-graphite mb-1">
                    Credit Account
                  </label>
                  <select
                    value={creditAccountId}
                    onChange={(e) => setCreditAccountId(e.target.value)}
                    className="w-full rounded border border-border-corporate bg-white px-2 py-1.5 text-xs text-graphite"
                  >
                    {CHART_OF_ACCOUNTS.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.code} · {a.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-graphite mb-1">
                    Credit Amount (₹)
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={creditAmount}
                    onChange={(e) => setCreditAmount(e.target.value)}
                    className="w-full rounded border border-border-corporate bg-white px-2 py-1.5 text-xs text-graphite"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <input
                  type="text"
                  value={narration}
                  onChange={(e) => setNarration(e.target.value)}
                  placeholder="Voucher narration..."
                  className="flex-1 min-w-[200px] rounded border border-border-corporate bg-white px-2.5 py-1.5 text-xs text-graphite"
                />
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-md bg-graphite hover:bg-graphite-secondary text-white text-xs font-semibold cursor-pointer"
                >
                  Post Voucher
                </button>
                <button
                  type="button"
                  onClick={() => setShowVoucherForm(false)}
                  className="px-3 py-1.5 rounded-md border border-border-corporate bg-white text-xs text-secondary-text cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {/* Section Content */}
          {activeSection === 'dashboard' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-graphite">
                  Financial Overview · {period}
                </h3>
                <StatusIndicator
                  label={
                    reports.trialBalance.isBalanced && reports.balanceSheet.isBalanced
                      ? 'Books Balanced'
                      : 'Mismatch'
                  }
                  tone="success"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <DashboardMetric label="Total Revenue" value={formatINR(reports.kpis.totalRevenue)} />
                <DashboardMetric label="Total Expenses" value={formatINR(reports.kpis.totalExpenses)} />
                <DashboardMetric
                  label="Net Profit"
                  value={formatINR(reports.kpis.netProfit)}
                  tone="success"
                />
                <DashboardMetric label="Bank Balance" value={formatINR(reports.kpis.bankBalance)} tone="violet" />
                <DashboardMetric label="Cash Balance" value={formatINR(reports.kpis.cashBalance)} />
                <DashboardMetric label="Receivables" value={formatINR(reports.kpis.receivables)} />
                <DashboardMetric label="Payables" value={formatINR(reports.kpis.payables)} />
                <DashboardMetric
                  label="Posted Vouchers"
                  value={String(vouchers.length)}
                  hint="Double-entry"
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div className="lg:col-span-7">
                  <DemoChart
                    title="Income vs Expense (Monthly Comparison)"
                    data={chartData}
                    primaryLabel="Income"
                    secondaryLabel="Expenses"
                    formatValue={formatINR}
                  />
                </div>
                <div className="lg:col-span-5 rounded-lg border border-border-corporate bg-white overflow-hidden">
                  <div className="px-3.5 py-2.5 bg-[#F9F8FD] border-b border-border-corporate text-xs font-semibold text-graphite">
                    Recent Voucher Entries
                  </div>
                  <div className="divide-y divide-border-corporate">
                    {vouchers
                      .slice(-5)
                      .reverse()
                      .map((v) => {
                        const total = v.lines.reduce((s, l) => s + l.debit, 0);
                        return (
                          <div
                            key={v.id}
                            className="px-3.5 py-2 flex items-center justify-between gap-2 text-xs"
                          >
                            <div className="min-w-0">
                              <div className="font-semibold text-graphite truncate">
                                {v.type} · {v.reference}
                              </div>
                              <div className="text-[10px] text-muted-text truncate">
                                {v.narration}
                              </div>
                            </div>
                            <span className="font-semibold text-graphite shrink-0">
                              {formatINR(total)}
                            </span>
                          </div>
                        );
                      })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'coa' && (
            <div className="rounded-lg border border-border-corporate overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F9F8FD] border-b border-border-corporate text-muted-text">
                  <tr>
                    <th className="px-3 py-2 font-semibold">Code</th>
                    <th className="px-3 py-2 font-semibold">Account Name</th>
                    <th className="px-3 py-2 font-semibold">Type</th>
                    <th className="px-3 py-2 font-semibold text-right">Current Balance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-corporate">
                  {reports.accountSummaries.map((s) => (
                    <tr key={s.account.id}>
                      <td className="px-3 py-2 text-muted-text">{s.account.code}</td>
                      <td className="px-3 py-2 font-medium text-graphite">{s.account.name}</td>
                      <td className="px-3 py-2">
                        <StatusIndicator label={s.account.type} />
                      </td>
                      <td className="px-3 py-2 text-right font-semibold text-graphite">
                        {formatINR(s.netBalance)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {(activeSection === 'transactions' ||
            activeSection === 'cash-book' ||
            activeSection === 'bank-book' ||
            activeSection === 'sales' ||
            activeSection === 'purchases') && (
            <div className="rounded-lg border border-border-corporate overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F9F8FD] border-b border-border-corporate text-muted-text">
                  <tr>
                    <th className="px-3 py-2 font-semibold">ID / Date</th>
                    <th className="px-3 py-2 font-semibold">Type</th>
                    <th className="px-3 py-2 font-semibold">Particulars (Dr / Cr)</th>
                    <th className="px-3 py-2 font-semibold text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-corporate">
                  {(activeSection === 'cash-book'
                    ? filterVouchersByAccount('cash')
                    : activeSection === 'bank-book'
                      ? filterVouchersByAccount('bank')
                      : activeSection === 'sales'
                        ? vouchers.filter((v) => v.type === 'Sales')
                        : activeSection === 'purchases'
                          ? vouchers.filter((v) => v.type === 'Purchase')
                          : vouchers
                  )
                    .slice()
                    .reverse()
                    .map((v) => {
                      const amt = v.lines.reduce((s, l) => s + l.debit, 0);
                      return (
                        <tr key={v.id}>
                          <td className="px-3 py-2">
                            <div className="font-semibold text-graphite">{v.id}</div>
                            <div className="text-[10px] text-muted-text">{v.date}</div>
                          </td>
                          <td className="px-3 py-2">
                            <StatusIndicator label={v.type} tone="violet" />
                          </td>
                          <td className="px-3 py-2">
                            <div className="text-graphite font-medium">{v.narration}</div>
                            <div className="text-[10px] text-muted-text">
                              {v.lines
                                .map(
                                  (l) =>
                                    `${l.debit > 0 ? 'Dr' : 'Cr'} ${accountNameMap.get(l.accountId) ?? l.accountId}`,
                                )
                                .join(' · ')}
                            </div>
                          </td>
                          <td className="px-3 py-2 text-right font-semibold text-graphite">
                            {formatINR(amt)}
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>
          )}

          {activeSection === 'ledger' && (
            <div className="rounded-lg border border-border-corporate overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F9F8FD] border-b border-border-corporate text-muted-text">
                  <tr>
                    <th className="px-3 py-2 font-semibold">Account</th>
                    <th className="px-3 py-2 font-semibold text-right">Total Debit</th>
                    <th className="px-3 py-2 font-semibold text-right">Total Credit</th>
                    <th className="px-3 py-2 font-semibold text-right">Net Balance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-corporate">
                  {reports.accountSummaries.map((s) => (
                    <tr key={s.account.id}>
                      <td className="px-3 py-2 font-medium text-graphite">
                        {s.account.code} · {s.account.name}
                      </td>
                      <td className="px-3 py-2 text-right text-secondary-text">
                        {formatINR(s.totalDebit)}
                      </td>
                      <td className="px-3 py-2 text-right text-secondary-text">
                        {formatINR(s.totalCredit)}
                      </td>
                      <td className="px-3 py-2 text-right font-semibold text-graphite">
                        {formatINR(s.netBalance)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeSection === 'trial-balance' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-graphite">Trial Balance</h3>
                <StatusIndicator
                  label={
                    reports.trialBalance.isBalanced
                      ? 'Debit = Credit Verified'
                      : 'Out of Balance'
                  }
                  tone={reports.trialBalance.isBalanced ? 'success' : 'danger'}
                />
              </div>
              <div className="rounded-lg border border-border-corporate overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#F9F8FD] border-b border-border-corporate text-muted-text">
                    <tr>
                      <th className="px-3 py-2 font-semibold">Account</th>
                      <th className="px-3 py-2 font-semibold text-right">Debit (₹)</th>
                      <th className="px-3 py-2 font-semibold text-right">Credit (₹)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-corporate">
                    {reports.trialBalance.rows.map((r) => (
                      <tr key={r.account.id}>
                        <td className="px-3 py-2 font-medium text-graphite">
                          {r.account.code} · {r.account.name}
                        </td>
                        <td className="px-3 py-2 text-right">
                          {r.debit > 0 ? formatINR(r.debit) : '—'}
                        </td>
                        <td className="px-3 py-2 text-right">
                          {r.credit > 0 ? formatINR(r.credit) : '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-[#F9F8FD] border-t-2 border-border-corporate font-bold text-graphite">
                    <tr>
                      <td className="px-3 py-2">Total</td>
                      <td className="px-3 py-2 text-right">
                        {formatINR(reports.trialBalance.totalDebit)}
                      </td>
                      <td className="px-3 py-2 text-right">
                        {formatINR(reports.trialBalance.totalCredit)}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          )}

          {activeSection === 'pnl' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-lg border border-border-corporate p-4 space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-muted-text">
                  Income
                </h4>
                {reports.profitAndLoss.incomes.map((i) => (
                  <div key={i.name} className="flex justify-between text-xs">
                    <span className="text-graphite">{i.name}</span>
                    <span className="font-semibold text-graphite">{formatINR(i.amount)}</span>
                  </div>
                ))}
                <div className="pt-2 border-t border-border-corporate flex justify-between text-xs font-bold text-graphite">
                  <span>Total Income</span>
                  <span>{formatINR(reports.profitAndLoss.totalIncome)}</span>
                </div>
              </div>

              <div className="rounded-lg border border-border-corporate p-4 space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-muted-text">
                  Expenses &amp; Net Profit
                </h4>
                {reports.profitAndLoss.expenses.map((ex) => (
                  <div key={ex.name} className="flex justify-between text-xs">
                    <span className="text-graphite">{ex.name}</span>
                    <span className="font-semibold text-graphite">{formatINR(ex.amount)}</span>
                  </div>
                ))}
                <div className="pt-2 border-t border-border-corporate flex justify-between text-xs font-bold text-[#027A48]">
                  <span>Net Profit</span>
                  <span>{formatINR(reports.profitAndLoss.netProfit)}</span>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'balance-sheet' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-graphite">Balance Sheet</h3>
                <StatusIndicator
                  label={
                    reports.balanceSheet.isBalanced
                      ? 'Assets = Liabilities + Equity'
                      : 'Check Balance'
                  }
                  tone={reports.balanceSheet.isBalanced ? 'success' : 'danger'}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-lg border border-border-corporate p-4 space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-muted-text">
                    Assets
                  </h4>
                  {reports.balanceSheet.assets.map((a) => (
                    <div key={a.name} className="flex justify-between text-xs">
                      <span className="text-graphite">{a.name}</span>
                      <span className="font-semibold text-graphite">{formatINR(a.amount)}</span>
                    </div>
                  ))}
                  <div className="pt-2 border-t border-border-corporate flex justify-between text-xs font-bold text-graphite">
                    <span>Total Assets</span>
                    <span>{formatINR(reports.balanceSheet.totalAssets)}</span>
                  </div>
                </div>

                <div className="rounded-lg border border-border-corporate p-4 space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-muted-text">
                    Liabilities &amp; Equity
                  </h4>
                  {reports.balanceSheet.liabilities.map((l) => (
                    <div key={l.name} className="flex justify-between text-xs">
                      <span className="text-graphite">{l.name}</span>
                      <span className="font-semibold text-graphite">{formatINR(l.amount)}</span>
                    </div>
                  ))}
                  {reports.balanceSheet.equity.map((eq) => (
                    <div key={eq.name} className="flex justify-between text-xs">
                      <span className="text-graphite">{eq.name}</span>
                      <span className="font-semibold text-graphite">{formatINR(eq.amount)}</span>
                    </div>
                  ))}
                  <div className="pt-2 border-t border-border-corporate flex justify-between text-xs font-bold text-graphite">
                    <span>Total Liabilities &amp; Equity</span>
                    <span>{formatINR(reports.balanceSheet.totalLiabilitiesAndEquity)}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </SoftwareDemoFrame>
  );
};
