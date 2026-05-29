"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Mic, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { expenseSchema, type ExpenseFormValues } from "@/lib/finance-schema";
import { useFinanceStore } from "@/store/finance-store";
import type { Expense } from "@/types/finance";

export function QuickExpenseForm() {
  const addInsight = useFinanceStore((state) => state.addInsight);
  const setExpenses = useFinanceStore((state) => state.setExpenses);
  const expenses = useFinanceStore((state) => state.expenses);
  const [serverMessage, setServerMessage] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ExpenseFormValues>({
    resolver: zodResolver(expenseSchema),
    defaultValues: {
      merchant: "",
      amount: 0,
      category: "food",
      occurredAt: new Date().toISOString().slice(0, 10),
    },
  });

  useEffect(() => {
    let active = true;

    async function loadExpenses() {
      const response = await fetch("/api/expenses");
      const result = await response.json();

      if (!active) {
        return;
      }

      if (response.ok) {
        setExpenses(result as Expense[]);
      } else {
        setServerMessage(result.error ?? "Connect Supabase to load expenses.");
      }
    }

    loadExpenses().catch(() => {
      if (active) {
        setServerMessage("Connect Supabase to load expenses.");
      }
    });

    return () => {
      active = false;
    };
  }, [setExpenses]);

  async function onSubmit(values: ExpenseFormValues) {
    setServerMessage("");

    const response = await fetch("/api/expenses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    const result = await response.json();

    if (!response.ok) {
      setServerMessage(result.error ?? "Could not save expense.");
      return;
    }

    const expense = result as Expense;
    setExpenses([expense, ...expenses]);
    addInsight({
      id: expense.id,
      severity: values.amount > 5000 ? "warning" : "info",
      title: `${values.merchant} logged`,
      recommendation:
        values.amount > 5000
          ? "FinxAI will compare this against your recent category rhythm."
          : "Expense captured and ready for categorization intelligence.",
      savingsEstimate: values.amount > 5000 ? 1200 : undefined,
    });
    setServerMessage("Expense saved to Supabase.");
    reset({ ...values, merchant: "", amount: 0 });
  }

  return (
    <form id="quick-expense" onSubmit={handleSubmit(onSubmit)} className="scroll-mt-28 rounded-[1.35rem] border border-white/10 bg-white/[0.045] p-5 shadow-[0_20px_70px_rgba(0,0,0,0.22)] backdrop-blur-xl">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="font-semibold text-white">Quick expense</p>
          <p className="mt-1 text-xs text-slate-400">Manual, voice, or bank import ready.</p>
        </div>
        <button
          type="button"
          aria-label="Voice entry"
          className="grid h-10 w-10 place-items-center rounded-full bg-cyan-300/10 text-cyan-200 transition hover:bg-cyan-300/15 hover:shadow-[0_0_28px_rgba(34,211,238,0.18)]"
          onClick={() => setServerMessage("Voice entry is ready for the next integration step.")}
        >
          <Mic className="h-4 w-4" />
        </button>
      </div>
      <div className="grid gap-3">
        <input
          {...register("merchant")}
          placeholder="Merchant"
          className="h-11 rounded-2xl border border-white/10 bg-slate-950/45 px-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-200/40 focus:bg-slate-950/65"
        />
        <div className="grid grid-cols-2 gap-3">
          <input
            {...register("amount", { valueAsNumber: true })}
            type="number"
            placeholder="Amount"
            className="h-11 min-w-0 rounded-2xl border border-white/10 bg-slate-950/45 px-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-200/40 focus:bg-slate-950/65"
          />
          <select
            {...register("category")}
            className="h-11 min-w-0 rounded-2xl border border-white/10 bg-slate-950/45 px-4 text-sm text-white outline-none transition focus:border-cyan-200/40 focus:bg-slate-950/65"
          >
            <option value="food">Food</option>
            <option value="rent">Rent</option>
            <option value="travel">Travel</option>
            <option value="subscriptions">Subscriptions</option>
            <option value="investments">Investments</option>
            <option value="utilities">Utilities</option>
            <option value="other">Other</option>
          </select>
        </div>
        <input
          {...register("occurredAt")}
          type="date"
          className="h-11 rounded-2xl border border-white/10 bg-slate-950/45 px-4 text-sm text-white outline-none transition focus:border-cyan-200/40 focus:bg-slate-950/65"
        />
      </div>
      <p className="mt-3 min-h-5 text-xs text-cyan-100">
        {errors.merchant?.message || errors.amount?.message || serverMessage}
      </p>
      <Button className="mt-3 w-full" type="submit" variant="secondary" disabled={isSubmitting}>
        <Plus className="h-4 w-4" />
        {isSubmitting ? "Saving..." : "Add expense"}
      </Button>
      <div className="mt-5 border-t border-white/10 pt-4">
        <div className="mb-3 flex items-center justify-between gap-3">
          <p className="text-sm font-semibold text-white">Recent expenses</p>
          <span className="text-xs text-slate-500">{expenses.length} saved</span>
        </div>
        <div className="grid max-h-52 gap-2 overflow-y-auto pr-1">
          {expenses.length ? (
            expenses.slice(0, 6).map((expense) => (
              <div key={expense.id} className="rounded-2xl border border-white/10 bg-slate-950/35 px-3 py-2">
                <div className="flex items-center justify-between gap-3">
                  <p className="min-w-0 truncate text-sm font-medium text-white">{expense.merchant}</p>
                  <p className="shrink-0 text-sm text-cyan-100">Rs {expense.amount.toLocaleString("en-IN")}</p>
                </div>
                <div className="mt-1 flex items-center justify-between gap-3 text-xs text-slate-500">
                  <span className="capitalize">{expense.category}</span>
                  <span>{new Date(expense.occurredAt).toLocaleDateString("en-IN")}</span>
                </div>
              </div>
            ))
          ) : (
            <p className="rounded-2xl border border-dashed border-white/10 px-3 py-4 text-sm text-slate-400">
              No expenses loaded yet.
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
