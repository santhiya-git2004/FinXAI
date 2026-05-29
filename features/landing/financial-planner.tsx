"use client";

import { PiggyBank, WalletCards } from "lucide-react";
import { ChangeEvent, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { analyzeFinance, formatInr } from "@/lib/finance-analytics";
import { useFinanceStore } from "@/store/finance-store";
import type { FinanceProfile } from "@/types/finance";

const profileStorageKey = "finxai-finance-profile";

function moneyInput(onChange: (value: number) => void) {
  return (event: ChangeEvent<HTMLInputElement>) => onChange(Number(event.target.value) || 0);
}

export function FinancialPlanner() {
  const expenses = useFinanceStore((state) => state.expenses);
  const profile = useFinanceStore((state) => state.profile);
  const setProfile = useFinanceStore((state) => state.setProfile);
  const [draft, setDraft] = useState<FinanceProfile>(profile);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const analysis = analyzeFinance(expenses, profile);

  useEffect(() => {
    let active = true;

    async function loadProfile() {
      const response = await fetch("/api/finance-profile");
      const result = await response.json();

      if (!active) {
        return;
      }

      if (response.ok) {
        const loadedProfile = result as FinanceProfile;
        setProfile(loadedProfile);
        setDraft(loadedProfile);
        localStorage.setItem(profileStorageKey, JSON.stringify(loadedProfile));
      } else {
        setMessage(result.error ?? "Could not load finance profile.");
      }
    }

    loadProfile().catch(() => {
      if (!active) {
        return;
      }

      const saved = localStorage.getItem(profileStorageKey);

      if (!saved) {
        setMessage("Connect Supabase to save profile settings.");
        return;
      }

      try {
        const parsed = JSON.parse(saved) as FinanceProfile;
        setProfile(parsed);
        setDraft(parsed);
        setMessage("Using local profile because Supabase is not available.");
      } catch {
        localStorage.removeItem(profileStorageKey);
      }
    });

    return () => {
      active = false;
    };
  }, [setProfile]);

  async function updateProfile() {
    setSaving(true);
    setMessage("");

    const response = await fetch("/api/finance-profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(draft),
    });
    const result = await response.json();

    setSaving(false);

    if (!response.ok) {
      setProfile(draft);
      localStorage.setItem(profileStorageKey, JSON.stringify(draft));
      setMessage(result.error ?? "Saved locally, but Supabase profile save failed.");
      return;
    }

    const savedProfile = result as FinanceProfile;
    setProfile(savedProfile);
    setDraft(savedProfile);
    localStorage.setItem(profileStorageKey, JSON.stringify(savedProfile));
    setMessage("Profile saved to Supabase.");
  }

  return (
    <div className="rounded-[1.35rem] border border-white/10 bg-slate-950/42 p-5">
      <div className="mb-5 flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-300/10 text-emerald-200">
          <WalletCards className="h-5 w-5" />
        </div>
        <div>
          <p className="font-semibold text-white">Income & savings plan</p>
          <p className="mt-1 text-sm text-slate-400">Tune the model to your real month.</p>
        </div>
      </div>

      <div className="grid gap-3">
        {[
          ["Monthly income", "monthlyIncome"],
          ["Savings target", "savingsTarget"],
          ["Emergency fund", "emergencyFund"],
          ["Fixed commitments", "fixedCommitments"],
        ].map(([label, key]) => (
          <label key={key} className="grid gap-2 text-xs text-slate-400">
            {label}
            <input
              type="number"
              value={draft[key as keyof FinanceProfile]}
              onChange={moneyInput((value) =>
                setDraft((current) => ({ ...current, [key]: value })),
              )}
              className="h-10 rounded-2xl border border-white/10 bg-slate-950/55 px-3 text-sm text-white outline-none focus:border-cyan-200/40"
            />
          </label>
        ))}
      </div>

      <Button type="button" variant="secondary" className="mt-4 w-full" onClick={updateProfile} disabled={saving}>
        <PiggyBank className="h-4 w-4" />
        {saving ? "Saving..." : "Update analysis"}
      </Button>
      <p className="mt-3 min-h-5 text-xs text-cyan-100">{message}</p>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
          <p className="text-xs text-slate-400">Projected saving</p>
          <p className="mt-1 font-semibold text-white">{formatInr(analysis.projectedSavings)}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
          <p className="text-xs text-slate-400">Runway</p>
          <p className="mt-1 font-semibold text-white">{analysis.runwayMonths} months</p>
        </div>
      </div>
    </div>
  );
}
