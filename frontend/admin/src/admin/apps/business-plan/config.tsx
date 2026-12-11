import { STRINGS } from "@linguaflow/shared-core";
import { Badge } from "../../shared/components/Badge";
import type { AdminAppConfig } from "../../shared/types";
import { formatCurrency } from "../../shared/utils/format";

type BusinessPlanRecord = {
  scenario: string;
  activeUsers: number;
  payingUsers: number;
  monthlyPrice: number;
  costs: number;
  startingCash: number;
  cac: number;
  ltv: number;
  validationSteps: number;
  risk: "high" | "medium" | "low";
};

const B = STRINGS.admin.businessPlan;
const F = STRINGS.admin.shared.fields;

const RECORDS: BusinessPlanRecord[] = [
  { scenario: B.pessimistic, activeUsers: 250, payingUsers: 8, monthlyPrice: 19, costs: 850, startingCash: 4200, cac: 65, ltv: 180, validationSteps: 3, risk: "high" },
  { scenario: B.realistic, activeUsers: 900, payingUsers: 45, monthlyPrice: 24, costs: 1450, startingCash: 9000, cac: 42, ltv: 360, validationSteps: 7, risk: "medium" },
  { scenario: B.optimistic, activeUsers: 2400, payingUsers: 180, monthlyPrice: 29, costs: 3200, startingCash: 18000, cac: 28, ltv: 620, validationSteps: 11, risk: "low" },
];

function getMrr(row: BusinessPlanRecord) {
  return row.payingUsers * row.monthlyPrice;
}

function getNetMonthly(row: BusinessPlanRecord) {
  return getMrr(row) - row.costs;
}

function getGrossMargin(row: BusinessPlanRecord) {
  const mrr = getMrr(row);
  if (!mrr) return 0;
  return Math.round(((mrr - row.costs) / mrr) * 100);
}

function getPayback(row: BusinessPlanRecord) {
  if (!row.monthlyPrice) return 0;
  return Number((row.cac / row.monthlyPrice).toFixed(1));
}

function getRunway(row: BusinessPlanRecord) {
  const net = getNetMonthly(row);
  if (net >= 0) return 99;
  return Math.max(0, Math.floor(row.startingCash / Math.abs(net)));
}

function getRiskLabel(risk: BusinessPlanRecord["risk"]) {
  if (risk === "low") return B.low;
  if (risk === "medium") return B.medium;
  return B.high;
}

export const businessPlanConfig: AdminAppConfig<BusinessPlanRecord> = {
  key: "business-plan",
  group: "strategy",
  icon: "BP",
  title: STRINGS.admin.apps.businessPlan.title,
  description: STRINGS.admin.apps.businessPlan.description,
  searchPlaceholder: STRINGS.admin.searchPlaceholders.businessPlan,
  getRecords: () => RECORDS,
  columns: [
    { key: "scenario", label: B.scenario, value: (row) => row.scenario },
    { key: "active", label: B.activeUsers, value: (row) => row.activeUsers },
    { key: "paying", label: B.payingUsers, value: (row) => row.payingUsers },
    { key: "conversion", label: B.conversion, value: (row) => `${Math.round((row.payingUsers / row.activeUsers) * 100)}%` },
    { key: "price", label: B.monthlyPrice, value: (row) => formatCurrency(row.monthlyPrice) },
    { key: "mrr", label: B.mrr, value: (row) => formatCurrency(getMrr(row)) },
    { key: "net", label: B.netMonthly, value: (row) => formatCurrency(getNetMonthly(row)) },
    { key: "margin", label: B.grossMargin, value: (row) => `${getGrossMargin(row)}%` },
    { key: "payback", label: B.payback, value: (row) => `${getPayback(row)}x` },
    { key: "runway", label: B.runwayMonths, value: (row) => getRunway(row) },
    { key: "risk", label: B.risk, value: (row) => <Badge tone={row.risk === "low" ? "good" : row.risk === "medium" ? "neutral" : "warn"}>{getRiskLabel(row.risk)}</Badge> },
  ],
  getMetrics: () => [
    { label: B.assumptions, value: RECORDS.length, detail: B.assumptionsDetail },
    { label: B.validation, value: RECORDS.reduce((sum, item) => sum + item.validationSteps, 0), detail: B.validationDetail },
    { label: B.runway, value: getRunway(RECORDS[1]), detail: B.runwayDetail },
    { label: B.grossMargin, value: `${getGrossMargin(RECORDS[1])}%`, detail: B.projectionOnly },
  ],
  renderAside: () => (
    <div className="admin-stack">
      <div className="admin-panel">
        <p>{B.projectionOnly}</p>
        <h2>{B.validationSteps}</h2>
        <span>{B.nextBillingStep}</span>
      </div>
      <div className="admin-panel">
        <p>{B.realistic}</p>
        <h2>{formatCurrency(getMrr(RECORDS[1]))}</h2>
        <span>{F.mrr}</span>
      </div>
    </div>
  ),
};
