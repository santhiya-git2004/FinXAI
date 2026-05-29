import { create } from "zustand";
import type { AiInsight, Expense, FinanceProfile } from "@/types/finance";

const defaultProfile: FinanceProfile = {
  monthlyIncome: 85000,
  savingsTarget: 20000,
  emergencyFund: 150000,
  fixedCommitments: 32000,
};

type FinanceState = {
  expenses: Expense[];
  insights: AiInsight[];
  healthScore: number;
  profile: FinanceProfile;
  setExpenses: (expenses: Expense[]) => void;
  setProfile: (profile: FinanceProfile) => void;
  addInsight: (insight: AiInsight) => void;
};

export const useFinanceStore = create<FinanceState>((set) => ({
  expenses: [],
  insights: [],
  healthScore: 87,
  profile: defaultProfile,
  setExpenses: (expenses) => set({ expenses }),
  setProfile: (profile) => set({ profile }),
  addInsight: (insight) => set((state) => ({ insights: [insight, ...state.insights] })),
}));
