import { z } from "zod";

export const expenseSchema = z.object({
  merchant: z.string().min(2, "Enter a merchant"),
  amount: z.number().positive("Amount must be positive"),
  category: z.enum(["food", "rent", "travel", "subscriptions", "investments", "utilities", "other"]),
  occurredAt: z.string().min(1, "Choose a date"),
});

export type ExpenseFormValues = z.infer<typeof expenseSchema>;

export const financeProfileSchema = z.object({
  monthlyIncome: z.number().min(0, "Monthly income cannot be negative"),
  savingsTarget: z.number().min(0, "Savings target cannot be negative"),
  emergencyFund: z.number().min(0, "Emergency fund cannot be negative"),
  fixedCommitments: z.number().min(0, "Fixed commitments cannot be negative"),
});

export type FinanceProfileFormValues = z.infer<typeof financeProfileSchema>;
