import { NextResponse } from "next/server";
import { financeProfileSchema } from "@/lib/finance-schema";
import { createSupabaseServerClient } from "@/services/supabase-server";
import type { FinanceProfile } from "@/types/finance";

type FinanceProfileRow = {
  monthly_income: number | string;
  savings_target: number | string;
  emergency_fund: number | string;
  fixed_commitments: number | string;
};

const defaultProfile: FinanceProfile = {
  monthlyIncome: 85000,
  savingsTarget: 20000,
  emergencyFund: 150000,
  fixedCommitments: 32000,
};

function toFinanceProfile(row: FinanceProfileRow): FinanceProfile {
  return {
    monthlyIncome: Number(row.monthly_income),
    savingsTarget: Number(row.savings_target),
    emergencyFund: Number(row.emergency_fund),
    fixedCommitments: Number(row.fixed_commitments),
  };
}

export async function GET() {
  try {
    const supabase = createSupabaseServerClient();
    const { data, error } = await supabase
      .from("finance_profiles")
      .select("monthly_income,savings_target,emergency_fund,fixed_commitments")
      .order("updated_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(data ? toFinanceProfile(data as FinanceProfileRow) : defaultProfile);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to load finance profile" },
      { status: 500 },
    );
  }
}

export async function PUT(request: Request) {
  try {
    const payload = financeProfileSchema.safeParse(await request.json());

    if (!payload.success) {
      return NextResponse.json(
        { error: payload.error.issues[0]?.message ?? "Invalid finance profile" },
        { status: 400 },
      );
    }

    const supabase = createSupabaseServerClient();
    const { monthlyIncome, savingsTarget, emergencyFund, fixedCommitments } = payload.data;
    const { data: existing, error: loadError } = await supabase
      .from("finance_profiles")
      .select("id")
      .order("updated_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (loadError) {
      return NextResponse.json({ error: loadError.message }, { status: 500 });
    }

    const values = {
      monthly_income: monthlyIncome,
      savings_target: savingsTarget,
      emergency_fund: emergencyFund,
      fixed_commitments: fixedCommitments,
      updated_at: new Date().toISOString(),
    };

    const query = existing?.id
      ? supabase
          .from("finance_profiles")
          .update(values)
          .eq("id", existing.id)
          .select("monthly_income,savings_target,emergency_fund,fixed_commitments")
          .single()
      : supabase
          .from("finance_profiles")
          .insert(values)
          .select("monthly_income,savings_target,emergency_fund,fixed_commitments")
          .single();

    const { data, error } = await query;

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(toFinanceProfile(data as FinanceProfileRow));
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to save finance profile" },
      { status: 500 },
    );
  }
}
