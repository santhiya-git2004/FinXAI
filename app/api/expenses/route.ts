import { NextResponse } from "next/server";
import { expenseSchema } from "@/lib/finance-schema";
import { createSupabaseServerClient } from "@/services/supabase-server";
import type { Expense } from "@/types/finance";

type ExpenseRow = {
  id: string;
  user_id: string | null;
  merchant: string;
  amount: number | string;
  currency: "INR" | "USD";
  category: Expense["category"];
  occurred_at: string;
  is_unusual: boolean | null;
};

function toExpense(row: ExpenseRow): Expense {
  return {
    id: row.id,
    userId: row.user_id ?? "demo-user",
    merchant: row.merchant,
    amount: Number(row.amount),
    currency: row.currency,
    category: row.category,
    occurredAt: row.occurred_at,
    isUnusual: Boolean(row.is_unusual),
  };
}

export async function GET() {
  try {
    const supabase = createSupabaseServerClient();
    const { data, error } = await supabase
      .from("expenses")
      .select("id,user_id,merchant,amount,currency,category,occurred_at,is_unusual")
      .order("occurred_at", { ascending: false })
      .order("created_at", { ascending: false });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json((data ?? []).map((row) => toExpense(row as ExpenseRow)));
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to load expenses" },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const payload = expenseSchema.safeParse(await request.json());

    if (!payload.success) {
      return NextResponse.json({ error: payload.error.issues[0]?.message ?? "Invalid expense" }, { status: 400 });
    }

    const supabase = createSupabaseServerClient();
    const { amount, category, merchant, occurredAt } = payload.data;
    const { data, error } = await supabase
      .from("expenses")
      .insert({
        merchant,
        amount,
        category,
        occurred_at: occurredAt,
        currency: "INR",
        is_unusual: amount > 5000,
      })
      .select("id,user_id,merchant,amount,currency,category,occurred_at,is_unusual")
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(toExpense(data as ExpenseRow), { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to save expense" },
      { status: 500 },
    );
  }
}
