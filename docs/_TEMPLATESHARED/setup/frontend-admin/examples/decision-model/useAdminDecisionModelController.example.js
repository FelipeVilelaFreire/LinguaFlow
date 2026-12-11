import { useMemo, useState } from 'react';
import { STRINGS } from '@project/shared-core';
import {
  DEFAULT_ASSUMPTIONS,
  HORIZON_MONTHS,
} from './AdminDecisionModel.config.example';
import { computeProjection, summarizeProjection } from './AdminDecisionModel.engine.example';

const T = STRINGS.admin.decisionModel;

const fmtMoney = (value) =>
  new Intl.NumberFormat(T.format.locale, {
    style: 'currency',
    currency: T.format.currency,
    maximumFractionDigits: 0,
  })
    .format(Number(value) || 0);

const fmtNumber = (value) =>
  new Intl.NumberFormat(T.format.locale, { maximumFractionDigits: 0 }).format(Number(value) || 0);

export const useAdminDecisionModelController = () => {
  const [assumptions, setAssumptions] = useState(DEFAULT_ASSUMPTIONS);
  const [openPanel, setOpenPanel] = useState(null);

  const projection = useMemo(
    () => computeProjection(assumptions, HORIZON_MONTHS),
    [assumptions]
  );
  const summary = useMemo(() => summarizeProjection(projection), [projection]);

  const metrics = useMemo(() => ([
    { key: 'mrr', label: T.metrics.finalMrr, value: fmtMoney(summary.finalMrr), icon: 'fa-chart-line' },
    { key: 'cash', label: T.metrics.finalCash, value: fmtMoney(summary.finalCash), icon: 'fa-vault' },
    {
      key: 'breakEven',
      label: T.metrics.breakEven,
      value: summary.breakEvenIndex == null
        ? T.metrics.notReached
        : T.metrics.month(summary.breakEvenIndex + 1),
      icon: 'fa-scale-balanced',
    },
    {
      key: 'extraCash',
      label: T.metrics.extraCashNeeded,
      value: fmtMoney(summary.extraCashNeeded),
      icon: 'fa-triangle-exclamation',
    },
  ]), [summary]);

  const updateAssumption = (key, value) => {
    setAssumptions((current) => ({ ...current, [key]: Number(value) || 0 }));
  };

  const applyScenario = (scenario) => {
    setAssumptions({ ...DEFAULT_ASSUMPTIONS, ...scenario.assumptions });
  };

  return {
    assumptions,
    metrics,
    openPanel,
    projection,
    applyScenario,
    closePanel: () => setOpenPanel(null),
    fmtMoney,
    fmtNumber,
    openAssumptions: () => setOpenPanel('assumptions'),
    openScenarios: () => setOpenPanel('scenarios'),
    updateAssumption,
  };
};
