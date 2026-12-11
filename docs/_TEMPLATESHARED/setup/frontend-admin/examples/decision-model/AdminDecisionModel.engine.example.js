export const clampPct = (value) => Math.max(0, Math.min(1, Number(value) || 0));

export const computeProjection = (assumptions, horizonMonths) => {
  const rows = [];
  let customers = Number(assumptions.startingCustomers) || 0;
  let cash = Number(assumptions.initialCapital) || 0;

  for (let monthIndex = 0; monthIndex < horizonMonths; monthIndex += 1) {
    const monthlyGrowthPct = clampPct(assumptions.monthlyGrowthPct);
    const churnPct = clampPct(assumptions.churnPct);
    const newOrganicCustomers = customers * monthlyGrowthPct;
    const marketingApplied = Math.max(0, Number(assumptions.marketingBudget) || 0);
    const newMarketingCustomers = marketingApplied / Math.max(1, Number(assumptions.cac) || 1);
    const lostCustomers = customers * churnPct;

    customers = Math.max(0, customers + newOrganicCustomers + newMarketingCustomers - lostCustomers);

    const grossRevenue = customers * (Number(assumptions.pricePerCustomer) || 0);
    const fees = grossRevenue * (clampPct(assumptions.gatewayPct) + clampPct(assumptions.taxPct));
    const netRevenue = grossRevenue - fees;
    const fixedCost = Number(assumptions.fixedCost) || 0;
    const supportCost = customers * (Number(assumptions.supportCostPerCustomer) || 0);
    const totalCost = fixedCost + supportCost + marketingApplied;
    const ebitda = netRevenue - totalCost;

    cash = cash + ebitda + (Number(assumptions.monthlyInjection) || 0);

    rows.push({
      monthIndex,
      customers,
      newCustomers: newOrganicCustomers + newMarketingCustomers,
      lostCustomers,
      grossRevenue,
      netRevenue,
      fixedCost,
      supportCost,
      marketingApplied,
      totalCost,
      ebitda,
      cashEnd: cash,
    });
  }

  return rows;
};

export const summarizeProjection = (projection) => {
  const finalMonth = projection[projection.length - 1] ?? {};
  const breakEvenIndex = projection.findIndex((row) => row.ebitda >= 0);
  const lowestCash = projection.reduce(
    (lowest, row) => Math.min(lowest, row.cashEnd),
    Number.POSITIVE_INFINITY
  );

  return {
    finalCustomers: finalMonth.customers ?? 0,
    finalMrr: finalMonth.netRevenue ?? 0,
    finalEbitda: finalMonth.ebitda ?? 0,
    finalCash: finalMonth.cashEnd ?? 0,
    breakEvenIndex: breakEvenIndex >= 0 ? breakEvenIndex : null,
    extraCashNeeded: Math.max(0, lowestCash < 0 ? Math.abs(lowestCash) : 0),
  };
};
