import type { Expense, FinanceProfile } from "@/types/finance";

export function formatInr(amount: number) {
  return `Rs ${Math.round(amount).toLocaleString("en-IN")}`;
}

export function analyzeFinance(expenses: Expense[], profile: FinanceProfile) {
  const monthlySpend = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const variableSpend = Math.max(0, monthlySpend - profile.fixedCommitments);
  const remainingCash = profile.monthlyIncome - monthlySpend;
  const projectedSavings = Math.max(0, remainingCash);
  const savingsGap = profile.savingsTarget - projectedSavings;
  const savingsRate = profile.monthlyIncome ? Math.round((projectedSavings / profile.monthlyIncome) * 100) : 0;
  const burnRate = Math.max(monthlySpend, 1);
  const runwayMonths = Math.round((profile.emergencyFund / burnRate) * 10) / 10;
  const budgetUsed = profile.monthlyIncome ? Math.min(100, Math.round((monthlySpend / profile.monthlyIncome) * 100)) : 0;

  const categoryTotals = expenses.reduce<Record<string, number>>((acc, expense) => {
    acc[expense.category] = (acc[expense.category] ?? 0) + expense.amount;
    return acc;
  }, {});
  const topCategories = Object.entries(categoryTotals)
    .sort((a, b) => b[1] - a[1])
    .map(([category, amount]) => ({
      category,
      amount,
      share: monthlySpend ? Math.round((amount / monthlySpend) * 100) : 0,
    }));
  const topCategory = topCategories[0];
  const unusualExpenses = expenses.filter((expense) => expense.amount > 5000 || expense.isUnusual);
  const healthScore = Math.max(
    35,
    Math.min(
      96,
      72 +
        (savingsRate >= 20 ? 10 : savingsRate >= 10 ? 4 : -8) +
        (budgetUsed < 70 ? 8 : budgetUsed < 90 ? 2 : -10) +
        (runwayMonths >= 6 ? 6 : runwayMonths >= 3 ? 2 : -6) -
        Math.min(8, unusualExpenses.length * 2),
    ),
  );

  return {
    monthlySpend,
    variableSpend,
    remainingCash,
    projectedSavings,
    savingsGap,
    savingsRate,
    runwayMonths,
    budgetUsed,
    topCategories,
    topCategory,
    unusualExpenses,
    healthScore,
  };
}
