export const HORIZON_MONTHS = 36;

export const DEFAULT_ASSUMPTIONS = {
  initialCapital: 10000,
  monthlyInjection: 1500,
  startingCustomers: 25,
  monthlyGrowthPct: 0.08,
  churnPct: 0.04,
  pricePerCustomer: 79,
  gatewayPct: 0.05,
  taxPct: 0.06,
  fixedCost: 1200,
  supportCostPerCustomer: 3,
  marketingBudget: 800,
  cac: 120,
};

export const SCENARIOS = [
  {
    key: 'conservative',
    labelKey: 'scenarios.conservative',
    assumptions: { monthlyGrowthPct: 0.04, churnPct: 0.07, cac: 160 },
  },
  {
    key: 'base',
    labelKey: 'scenarios.base',
    assumptions: { monthlyGrowthPct: 0.08, churnPct: 0.04, cac: 120 },
  },
  {
    key: 'optimistic',
    labelKey: 'scenarios.optimistic',
    assumptions: { monthlyGrowthPct: 0.14, churnPct: 0.025, cac: 90 },
  },
];

export const ASSUMPTION_GROUPS = [
  {
    key: 'capital',
    titleKey: 'assumptionGroups.capital',
    fields: [
      { key: 'initialCapital', type: 'currency', labelKey: 'fields.initialCapital' },
      { key: 'monthlyInjection', type: 'currency', labelKey: 'fields.monthlyInjection' },
    ],
  },
  {
    key: 'growth',
    titleKey: 'assumptionGroups.growth',
    fields: [
      { key: 'startingCustomers', type: 'number', labelKey: 'fields.startingCustomers' },
      { key: 'monthlyGrowthPct', type: 'pct', labelKey: 'fields.monthlyGrowthPct' },
      { key: 'churnPct', type: 'pct', labelKey: 'fields.churnPct' },
    ],
  },
  {
    key: 'economics',
    titleKey: 'assumptionGroups.economics',
    fields: [
      { key: 'pricePerCustomer', type: 'currency', labelKey: 'fields.pricePerCustomer' },
      { key: 'gatewayPct', type: 'pct', labelKey: 'fields.gatewayPct' },
      { key: 'taxPct', type: 'pct', labelKey: 'fields.taxPct' },
      { key: 'fixedCost', type: 'currency', labelKey: 'fields.fixedCost' },
      { key: 'supportCostPerCustomer', type: 'currency', labelKey: 'fields.supportCostPerCustomer' },
      { key: 'marketingBudget', type: 'currency', labelKey: 'fields.marketingBudget' },
      { key: 'cac', type: 'currency', labelKey: 'fields.cac' },
    ],
  },
];

export const SHEET_SECTIONS = [
  {
    key: 'base',
    labelKey: 'sheet.sections.base',
    rows: [
      { key: 'customers', labelKey: 'sheet.rows.customers', kind: 'stock' },
      { key: 'newCustomers', labelKey: 'sheet.rows.newCustomers', kind: 'flow' },
      { key: 'lostCustomers', labelKey: 'sheet.rows.lostCustomers', kind: 'flow-negative' },
    ],
  },
  {
    key: 'revenue',
    labelKey: 'sheet.sections.revenue',
    rows: [
      { key: 'grossRevenue', labelKey: 'sheet.rows.grossRevenue', kind: 'currency-positive' },
      { key: 'netRevenue', labelKey: 'sheet.rows.netRevenue', kind: 'currency-positive' },
    ],
  },
  {
    key: 'costs',
    labelKey: 'sheet.sections.costs',
    rows: [
      { key: 'fixedCost', labelKey: 'sheet.rows.fixedCost', kind: 'currency-negative' },
      { key: 'supportCost', labelKey: 'sheet.rows.supportCost', kind: 'currency-negative' },
      { key: 'marketingApplied', labelKey: 'sheet.rows.marketingApplied', kind: 'currency-negative' },
      { key: 'totalCost', labelKey: 'sheet.rows.totalCost', kind: 'currency-negative' },
    ],
  },
  {
    key: 'result',
    labelKey: 'sheet.sections.result',
    rows: [
      { key: 'ebitda', labelKey: 'sheet.rows.ebitda', kind: 'currency-signed' },
      { key: 'cashEnd', labelKey: 'sheet.rows.cashEnd', kind: 'currency-signed' },
    ],
  },
];
