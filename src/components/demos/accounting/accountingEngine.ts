export type AccountType = 'Asset' | 'Liability' | 'Equity' | 'Income' | 'Expense';
export type VoucherType = 'Receipt' | 'Payment' | 'Contra' | 'Journal' | 'Sales' | 'Purchase';

export interface Account {
  id: string;
  code: string;
  name: string;
  type: AccountType;
  normalBalance: 'Debit' | 'Credit';
}

export interface VoucherLine {
  accountId: string;
  debit: number;
  credit: number;
}

export interface Voucher {
  id: string;
  date: string;
  type: VoucherType;
  reference: string;
  narration: string;
  lines: VoucherLine[];
}

export function formatINR(amount: number): string {
  const abs = Math.abs(Math.round(amount));
  const formatted = new Intl.NumberFormat('en-IN').format(abs);
  return amount < 0 ? `-₹${formatted}` : `₹${formatted}`;
}

export const CHART_OF_ACCOUNTS: Account[] = [
  { id: 'cash', code: '1001', name: 'Cash in Hand', type: 'Asset', normalBalance: 'Debit' },
  { id: 'bank', code: '1002', name: 'Bank Account (Demo)', type: 'Asset', normalBalance: 'Debit' },
  { id: 'ar', code: '1100', name: 'Accounts Receivable', type: 'Asset', normalBalance: 'Debit' },
  { id: 'inventory', code: '1200', name: 'Stock & Inventory', type: 'Asset', normalBalance: 'Debit' },
  { id: 'equipment', code: '1500', name: 'Office Equipment', type: 'Asset', normalBalance: 'Debit' },
  { id: 'ap', code: '2001', name: 'Accounts Payable', type: 'Liability', normalBalance: 'Credit' },
  { id: 'equity', code: '3001', name: "Owner's Capital", type: 'Equity', normalBalance: 'Credit' },
  { id: 'sales', code: '4001', name: 'Sales Revenue', type: 'Income', normalBalance: 'Credit' },
  { id: 'services', code: '4002', name: 'Service Income', type: 'Income', normalBalance: 'Credit' },
  { id: 'purchases', code: '5001', name: 'Cost of Purchases', type: 'Expense', normalBalance: 'Debit' },
  { id: 'rent', code: '5100', name: 'Rent & Utilities', type: 'Expense', normalBalance: 'Debit' },
  { id: 'salaries', code: '5200', name: 'Staff Salaries', type: 'Expense', normalBalance: 'Debit' },
];

export const INITIAL_VOUCHERS: Voucher[] = [
  {
    id: 'V-1001',
    date: '2026-04-01',
    type: 'Receipt',
    reference: 'CAP-01',
    narration: 'Initial capital deposited into business bank account',
    lines: [
      { accountId: 'bank', debit: 850000, credit: 0 },
      { accountId: 'equity', debit: 0, credit: 850000 },
    ],
  },
  {
    id: 'V-1002',
    date: '2026-04-03',
    type: 'Contra',
    reference: 'CNT-01',
    narration: 'Cash withdrawn from bank for petty cash register',
    lines: [
      { accountId: 'cash', debit: 65000, credit: 0 },
      { accountId: 'bank', debit: 0, credit: 65000 },
    ],
  },
  {
    id: 'V-1003',
    date: '2026-04-05',
    type: 'Payment',
    reference: 'EQP-01',
    narration: 'Workstations and office setup purchased via bank',
    lines: [
      { accountId: 'equipment', debit: 145000, credit: 0 },
      { accountId: 'bank', debit: 0, credit: 145000 },
    ],
  },
  {
    id: 'V-1004',
    date: '2026-04-08',
    type: 'Purchase',
    reference: 'PUR-104',
    narration: 'Inventory stock purchased on credit from supplier',
    lines: [
      { accountId: 'purchases', debit: 118000, credit: 0 },
      { accountId: 'ap', debit: 0, credit: 118000 },
    ],
  },
  {
    id: 'V-1005',
    date: '2026-04-12',
    type: 'Sales',
    reference: 'INV-201',
    narration: 'B2B product supply invoice raised on credit',
    lines: [
      { accountId: 'ar', debit: 245000, credit: 0 },
      { accountId: 'sales', debit: 0, credit: 245000 },
    ],
  },
  {
    id: 'V-1006',
    date: '2026-04-15',
    type: 'Receipt',
    reference: 'REC-088',
    narration: 'Partial customer payment received via bank transfer',
    lines: [
      { accountId: 'bank', debit: 165000, credit: 0 },
      { accountId: 'ar', debit: 0, credit: 165000 },
    ],
  },
  {
    id: 'V-1007',
    date: '2026-04-18',
    type: 'Sales',
    reference: 'INV-202',
    narration: 'Annual maintenance & consulting fee received in bank',
    lines: [
      { accountId: 'bank', debit: 120000, credit: 0 },
      { accountId: 'services', debit: 0, credit: 120000 },
    ],
  },
  {
    id: 'V-1008',
    date: '2026-04-22',
    type: 'Payment',
    reference: 'PAY-042',
    narration: 'Monthly office rent, power & internet charges',
    lines: [
      { accountId: 'rent', debit: 34000, credit: 0 },
      { accountId: 'cash', debit: 0, credit: 34000 },
    ],
  },
  {
    id: 'V-1009',
    date: '2026-04-28',
    type: 'Payment',
    reference: 'PAY-049',
    narration: 'Monthly staff payroll disbursement via bank',
    lines: [
      { accountId: 'salaries', debit: 78000, credit: 0 },
      { accountId: 'bank', debit: 0, credit: 78000 },
    ],
  },
];

export interface AccountSummary {
  account: Account;
  totalDebit: number;
  totalCredit: number;
  netBalance: number; // positive means normal balance direction
}

export interface AccountingReports {
  accountSummaries: AccountSummary[];
  trialBalance: {
    rows: Array<{ account: Account; debit: number; credit: number }>;
    totalDebit: number;
    totalCredit: number;
    isBalanced: boolean;
  };
  profitAndLoss: {
    incomes: Array<{ name: string; amount: number }>;
    expenses: Array<{ name: string; amount: number }>;
    totalIncome: number;
    totalExpense: number;
    netProfit: number;
  };
  balanceSheet: {
    assets: Array<{ name: string; amount: number }>;
    liabilities: Array<{ name: string; amount: number }>;
    equity: Array<{ name: string; amount: number }>;
    totalAssets: number;
    totalLiabilitiesAndEquity: number;
    isBalanced: boolean;
  };
  kpis: {
    totalRevenue: number;
    totalExpenses: number;
    netProfit: number;
    cashBalance: number;
    bankBalance: number;
    receivables: number;
    payables: number;
  };
}

export function computeAccountingReports(vouchers: Voucher[]): AccountingReports {
  const totals = new Map<string, { debit: number; credit: number }>();
  for (const acc of CHART_OF_ACCOUNTS) {
    totals.set(acc.id, { debit: 0, credit: 0 });
  }

  for (const v of vouchers) {
    for (const line of v.lines) {
      const current = totals.get(line.accountId);
      if (current) {
        current.debit += line.debit;
        current.credit += line.credit;
      }
    }
  }

  const accountSummaries: AccountSummary[] = CHART_OF_ACCOUNTS.map((account) => {
    const t = totals.get(account.id) ?? { debit: 0, credit: 0 };
    const netBalance =
      account.normalBalance === 'Debit' ? t.debit - t.credit : t.credit - t.debit;
    return {
      account,
      totalDebit: t.debit,
      totalCredit: t.credit,
      netBalance,
    };
  });

  const tbRows = accountSummaries
    .filter((s) => s.totalDebit > 0 || s.totalCredit > 0)
    .map((s) => {
      const diff = s.totalDebit - s.totalCredit;
      return {
        account: s.account,
        debit: diff > 0 ? diff : 0,
        credit: diff < 0 ? Math.abs(diff) : 0,
      };
    });

  const tbTotalDebit = tbRows.reduce((acc, r) => acc + r.debit, 0);
  const tbTotalCredit = tbRows.reduce((acc, r) => acc + r.credit, 0);

  const incomes = accountSummaries
    .filter((s) => s.account.type === 'Income' && s.netBalance !== 0)
    .map((s) => ({ name: s.account.name, amount: s.netBalance }));

  const expenses = accountSummaries
    .filter((s) => s.account.type === 'Expense' && s.netBalance !== 0)
    .map((s) => ({ name: s.account.name, amount: s.netBalance }));

  const totalIncome = incomes.reduce((sum, i) => sum + i.amount, 0);
  const totalExpense = expenses.reduce((sum, e) => sum + e.amount, 0);
  const netProfit = totalIncome - totalExpense;

  const assets = accountSummaries
    .filter((s) => s.account.type === 'Asset' && s.netBalance !== 0)
    .map((s) => ({ name: s.account.name, amount: s.netBalance }));

  const liabilities = accountSummaries
    .filter((s) => s.account.type === 'Liability' && s.netBalance !== 0)
    .map((s) => ({ name: s.account.name, amount: s.netBalance }));

  const equityBase = accountSummaries
    .filter((s) => s.account.type === 'Equity' && s.netBalance !== 0)
    .map((s) => ({ name: s.account.name, amount: s.netBalance }));

  const equity = [
    ...equityBase,
    { name: 'Current Period Net Profit', amount: netProfit },
  ];

  const totalAssets = assets.reduce((sum, a) => sum + a.amount, 0);
  const totalLiabilities = liabilities.reduce((sum, l) => sum + l.amount, 0);
  const totalEquity = equity.reduce((sum, eq) => sum + eq.amount, 0);
  const totalLiabilitiesAndEquity = totalLiabilities + totalEquity;

  const byId = new Map(accountSummaries.map((s) => [s.account.id, s.netBalance]));

  return {
    accountSummaries,
    trialBalance: {
      rows: tbRows,
      totalDebit: tbTotalDebit,
      totalCredit: tbTotalCredit,
      isBalanced: tbTotalDebit === tbTotalCredit,
    },
    profitAndLoss: {
      incomes,
      expenses,
      totalIncome,
      totalExpense,
      netProfit,
    },
    balanceSheet: {
      assets,
      liabilities,
      equity,
      totalAssets,
      totalLiabilitiesAndEquity,
      isBalanced: totalAssets === totalLiabilitiesAndEquity,
    },
    kpis: {
      totalRevenue: totalIncome,
      totalExpenses: totalExpense,
      netProfit,
      cashBalance: byId.get('cash') ?? 0,
      bankBalance: byId.get('bank') ?? 0,
      receivables: byId.get('ar') ?? 0,
      payables: byId.get('ap') ?? 0,
    },
  };
}
