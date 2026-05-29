"use client";

import { FormEvent, useState } from "react";
import { MessageSquareText, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { analyzeFinance, formatInr } from "@/lib/finance-analytics";
import { useFinanceStore } from "@/store/finance-store";
import type { Expense, FinanceProfile } from "@/types/finance";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
};

const starterMessages: ChatMessage[] = [
  { id: "starter-user", role: "user", text: "Can I afford to invest more this month?" },
  {
    id: "starter-assistant",
    role: "assistant",
    text: "Yes. After rent, subscriptions, and your emergency buffer, Rs 12,500 is safe to move.",
  },
];

function getCategoryTotal(expenses: Expense[], category: string) {
  return expenses
    .filter((expense) => expense.category === category)
    .reduce((sum, expense) => sum + expense.amount, 0);
}

function buildAnswer(question: string, expenses: Expense[], profile: FinanceProfile) {
  const normalized = question.toLowerCase();
  const analysis = analyzeFinance(expenses, profile);
  const count = expenses.length;
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const categoryTotals = expenses.reduce<Record<string, number>>((acc, expense) => {
    acc[expense.category] = (acc[expense.category] ?? 0) + expense.amount;
    return acc;
  }, {});
  const sortedCategories = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1]);
  const [topCategory, topAmount] = sortedCategories[0] ?? ["none", 0];
  const highestExpense = [...expenses].sort((a, b) => b.amount - a.amount)[0];
  const recentExpense = [...expenses].sort((a, b) => b.occurredAt.localeCompare(a.occurredAt))[0];
  const requestedCategory = ["food", "rent", "travel", "subscriptions", "investments", "utilities", "other"].find(
    (category) => normalized.includes(category),
  );

  if (count === 0) {
    if (normalized.includes("budget")) {
      return "I need at least a few saved expenses before I can build a budget. Add recent food, rent, travel, subscriptions, and utilities first.";
    }

    if (normalized.includes("save") || normalized.includes("invest")) {
      return `Your savings target is ${formatInr(profile.savingsTarget)} and monthly income is ${formatInr(
        profile.monthlyIncome,
      )}. Add expenses so I can calculate what is safely investable.`;
    }

    if (normalized.includes("income")) {
      return `Your current income setting is ${formatInr(profile.monthlyIncome)} per month. Update it in Income & savings plan if this is not correct.`;
    }

    return "No expenses are loaded yet, so I can only use your income and savings settings. Add expenses to unlock budget, risk, category, and runway analysis.";
  }

  if (requestedCategory) {
    const amount = getCategoryTotal(expenses, requestedCategory);
    const share = total ? Math.round((amount / total) * 100) : 0;
    return `${requestedCategory} spending is ${formatInr(amount)}, about ${share}% of your tracked total. ${
      amount > total * 0.35 ? "That category is high and should be reviewed first." : "That category looks manageable right now."
    }`;
  }

  if (normalized.includes("income") || normalized.includes("salary")) {
    return `Your monthly income is set to ${formatInr(profile.monthlyIncome)}. After tracked expenses of ${formatInr(
      analysis.monthlySpend,
    )}, projected remaining cash is ${formatInr(analysis.remainingCash)}.`;
  }

  if (normalized.includes("runway") || normalized.includes("emergency")) {
    return `Your emergency fund runway is ${analysis.runwayMonths} months, based on ${formatInr(
      profile.emergencyFund,
    )} emergency savings and current monthly spend of ${formatInr(analysis.monthlySpend)}.`;
  }

  if (normalized.includes("goal") || normalized.includes("target")) {
    return analysis.savingsGap <= 0
      ? `You are on track for your ${formatInr(profile.savingsTarget)} savings target. Projected saving is ${formatInr(
          analysis.projectedSavings,
        )}.`
      : `You are short of your savings target by ${formatInr(analysis.savingsGap)}. Reduce ${topCategory} first or lower fixed commitments.`;
  }

  if (normalized.includes("total") || normalized.includes("spent") || normalized.includes("spend")) {
    return `You have logged ${formatInr(total)} across ${count} expenses. The biggest category is ${topCategory} at ${formatInr(topAmount)}.`;
  }

  if (normalized.includes("highest") || normalized.includes("biggest") || normalized.includes("largest")) {
    return highestExpense
      ? `Your largest expense is ${highestExpense.merchant} for ${formatInr(highestExpense.amount)} in ${highestExpense.category}.`
      : "I could not find a largest expense yet.";
  }

  if (normalized.includes("recent") || normalized.includes("latest") || normalized.includes("last")) {
    return recentExpense
      ? `Your latest expense is ${recentExpense.merchant} for ${formatInr(recentExpense.amount)} on ${new Date(
          recentExpense.occurredAt,
        ).toLocaleDateString("en-IN")}.`
      : "I could not find a recent expense yet.";
  }

  if (normalized.includes("save") || normalized.includes("invest") || normalized.includes("afford")) {
    const suggested = Math.max(0, Math.min(analysis.projectedSavings - 2000, profile.savingsTarget));
    return suggested > 0
      ? `A conservative amount to save or invest is ${formatInr(suggested)}. Your projected savings rate is ${
          analysis.savingsRate
        }%, and ${topCategory} is the category to watch.`
      : `I would not invest more yet. Projected remaining cash is ${formatInr(
          analysis.remainingCash,
        )}, which is too tight after expenses.`;
  }

  if (normalized.includes("unusual") || normalized.includes("risk") || normalized.includes("high") || normalized.includes("alert")) {
    const unusual = expenses.filter((expense) => expense.amount > 5000 || expense.isUnusual);

    if (!unusual.length) {
      return `No high-risk expenses are visible in the current list. Your biggest pressure is still ${topCategory} at ${formatInr(topAmount)}.`;
    }

    return `${unusual.length} expense${unusual.length > 1 ? "s look" : " looks"} unusual. The top one is ${
      unusual.sort((a, b) => b.amount - a.amount)[0].merchant
    } at ${formatInr(unusual.sort((a, b) => b.amount - a.amount)[0].amount)}.`;
  }

  if (normalized.includes("budget") || normalized.includes("control") || normalized.includes("reduce")) {
    const reduction = Math.round(topAmount * 0.15);
    return `Start with ${topCategory}. A 15% reduction there would free about ${formatInr(
      reduction,
    )}. Your budget usage is currently ${analysis.budgetUsed}% of income.`;
  }

  if (normalized.includes("summary") || normalized.includes("overview") || normalized.includes("report")) {
    const categoryText = sortedCategories
      .slice(0, 3)
      .map(([category, amount]) => `${category}: ${formatInr(amount)}`)
      .join(", ");
    return `Summary: income ${formatInr(profile.monthlyIncome)}, spend ${formatInr(total)}, projected saving ${formatInr(
      analysis.projectedSavings,
    )}. Top categories are ${categoryText}.`;
  }

  return `I can answer that from your tracked finance model: income is ${formatInr(profile.monthlyIncome)}, spend is ${formatInr(
    total,
  )}, top category is ${topCategory}, and the largest item is ${
    highestExpense?.merchant ?? "not available"
  }. Try asking about total spend, highest expense, budget, risk, savings, or a category like food.`;
}

export function AiChat() {
  const expenses = useFinanceStore((state) => state.expenses);
  const profile = useFinanceStore((state) => state.profile);
  const [messages, setMessages] = useState<ChatMessage[]>(starterMessages);
  const [question, setQuestion] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = question.trim();

    if (!trimmed) {
      return;
    }

    const answer = buildAnswer(trimmed, expenses, profile);
    const now = Date.now();

    setMessages((current) => [
      ...current,
      { id: `user-${now}`, role: "user", text: trimmed },
      { id: `assistant-${now}`, role: "assistant", text: answer },
    ]);
    setQuestion("");
  }

  return (
    <GlassCard className="mt-8 overflow-hidden p-5">
      <div className="flex items-center gap-3 border-b border-white/10 pb-4">
        <MessageSquareText className="h-5 w-5 text-cyan-200" />
        <p className="font-semibold text-white">Ask FinxAI</p>
      </div>
      <div className="mt-5 max-h-80 space-y-4 overflow-y-auto pr-1 text-sm">
        {messages.map((message) => (
          <div
            key={message.id}
            className={
              message.role === "user"
                ? "max-w-[86%] rounded-2xl bg-white/[0.06] p-4 text-slate-200"
                : "ml-auto max-w-[88%] rounded-2xl bg-cyan-300/12 p-4 text-cyan-50"
            }
          >
            {message.text}
          </div>
        ))}
      </div>
      <form onSubmit={onSubmit} className="mt-5 flex items-center gap-3 rounded-full border border-white/10 bg-slate-950/50 px-3 py-2">
        <input
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder="Ask about runway, spend, or savings"
          className="min-w-0 flex-1 bg-transparent px-2 text-sm text-white outline-none placeholder:text-slate-500"
        />
        <Button type="submit" size="icon" aria-label="Send message">
          <Send className="h-4 w-4" />
        </Button>
      </form>
    </GlassCard>
  );
}
