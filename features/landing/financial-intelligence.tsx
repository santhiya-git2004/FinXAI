"use client";

import { AlertTriangle, Goal, Landmark, TrendingUp } from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis } from "recharts";
import { ChartFrame } from "@/components/ui/chart-frame";
import { analyzeFinance, formatInr } from "@/lib/finance-analytics";
import { useFinanceStore } from "@/store/finance-store";

export function FinancialIntelligence() {
  const expenses = useFinanceStore((state) => state.expenses);
  const profile = useFinanceStore((state) => state.profile);
  const analysis = analyzeFinance(expenses, profile);
  const categoryChart = analysis.topCategories.length
    ? analysis.topCategories.map((item) => ({ name: item.category, amount: item.amount }))
    : [
        { name: "income", amount: profile.monthlyIncome },
        { name: "target", amount: profile.savingsTarget },
      ];

  const scoreColor =
    analysis.healthScore >= 82 ? "text-emerald-200" : analysis.healthScore >= 65 ? "text-cyan-100" : "text-amber-200";

  return (
    <div className="grid gap-4">
      <div className="grid gap-4 md:grid-cols-4">
        {[
          { label: "Financial health", value: `${analysis.healthScore}`, detail: "live score", icon: TrendingUp },
          { label: "Income", value: formatInr(profile.monthlyIncome), detail: "monthly", icon: Landmark },
          { label: "Savings rate", value: `${analysis.savingsRate}%`, detail: `${formatInr(analysis.projectedSavings)} projected`, icon: Goal },
          { label: "Budget used", value: `${analysis.budgetUsed}%`, detail: `${formatInr(analysis.monthlySpend)} spent`, icon: AlertTriangle },
        ].map((metric) => {
          const Icon = metric.icon;

          return (
            <div key={metric.label} className="rounded-[1.35rem] border border-white/10 bg-white/[0.045] p-5">
              <Icon className="h-5 w-5 text-cyan-200" />
              <p className="mt-4 text-sm text-slate-400">{metric.label}</p>
              <p className={`mt-2 font-manrope text-2xl font-semibold ${metric.label === "Financial health" ? scoreColor : "text-white"}`}>
                {metric.value}
              </p>
              <p className="mt-1 text-xs text-slate-500">{metric.detail}</p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="rounded-[1.35rem] border border-white/10 bg-[linear-gradient(145deg,rgba(255,255,255,0.075),rgba(255,255,255,0.03))] p-5">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-semibold text-white">Category intelligence</p>
              <p className="mt-1 text-sm text-slate-400">Real spend distribution from saved expenses.</p>
            </div>
            <span className="rounded-full border border-white/10 bg-slate-950/45 px-3 py-2 text-sm text-slate-300">
              {expenses.length} transactions
            </span>
          </div>
          <div className="h-64">
            <ChartFrame>
              <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                <BarChart data={categoryChart}>
                  <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
                  <Tooltip contentStyle={{ background: "#07111f", border: "1px solid rgba(255,255,255,.12)", borderRadius: 16, color: "#fff" }} />
                  <Bar dataKey="amount" fill="#22d3ee" radius={[10, 10, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartFrame>
          </div>
        </div>

        <div className="grid gap-4">
          <div className="rounded-[1.35rem] border border-cyan-200/15 bg-cyan-300/8 p-5">
            <p className="text-sm text-cyan-100">AI financial read</p>
            <h3 className="mt-3 text-xl font-semibold text-white">
              {analysis.savingsGap <= 0 ? "Savings target is on track." : "Savings target needs attention."}
            </h3>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              {analysis.savingsGap <= 0
                ? `You are projected to save ${formatInr(analysis.projectedSavings)}, which clears your target.`
                : `You need ${formatInr(analysis.savingsGap)} more to hit your monthly savings target.`}
            </p>
          </div>

          <div className="rounded-[1.35rem] border border-white/10 bg-white/[0.045] p-5">
            <p className="font-semibold text-white">Priority actions</p>
            <div className="mt-4 grid gap-3">
              <p className="rounded-2xl bg-slate-950/40 p-3 text-sm leading-6 text-slate-300">
                {analysis.topCategory
                  ? `Review ${analysis.topCategory.category}: it is ${analysis.topCategory.share}% of tracked spend.`
                  : "Add expenses to unlock category recommendations."}
              </p>
              <p className="rounded-2xl bg-slate-950/40 p-3 text-sm leading-6 text-slate-300">
                Keep emergency runway above 6 months. Current runway is {analysis.runwayMonths} months.
              </p>
              <p className="rounded-2xl bg-slate-950/40 p-3 text-sm leading-6 text-slate-300">
                {analysis.unusualExpenses.length
                  ? `${analysis.unusualExpenses.length} high-value expenses need review.`
                  : "No high-value anomaly is visible in current expenses."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
