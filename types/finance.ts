export type ExpenseCategory =
  | "food"
  | "rent"
  | "travel"
  | "subscriptions"
  | "investments"
  | "utilities"
  | "other";

export type Expense = {
  id: string;
  userId: string;
  merchant: string;
  amount: number;
  currency: "INR" | "USD";
  category: ExpenseCategory;
  occurredAt: string;
  isUnusual?: boolean;
};

export type AiInsight = {
  id: string;
  severity: "info" | "warning" | "opportunity";
  title: string;
  recommendation: string;
  savingsEstimate?: number;
};

export type FinanceProfile = {
  monthlyIncome: number;
  savingsTarget: number;
  emergencyFund: number;
  fixedCommitments: number;
};
