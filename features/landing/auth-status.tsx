"use client";

import { LogOut, UserRound } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { createSupabaseBrowserClient } from "@/services/supabase";

export function AuthStatus({ compact = false, onNavigate }: { compact?: boolean; onNavigate?: () => void }) {
  const supabase = useMemo(() => createSupabaseBrowserClient(), []);
  const [email, setEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(Boolean(supabase));

  useEffect(() => {
    const readDemoUser = () => localStorage.getItem("finxai-demo-user");

    setEmail(readDemoUser());

    function handleAuthChange() {
      setEmail(readDemoUser());
    }

    window.addEventListener("storage", handleAuthChange);
    window.addEventListener("finxai-auth-change", handleAuthChange);

    if (!supabase) {
      setLoading(false);
      return () => {
        window.removeEventListener("storage", handleAuthChange);
        window.removeEventListener("finxai-auth-change", handleAuthChange);
      };
    }

    let active = true;

    supabase.auth.getUser().then(({ data }) => {
      if (active) {
        setEmail(readDemoUser() ?? data.user?.email ?? null);
        setLoading(false);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setEmail(readDemoUser() ?? session?.user.email ?? null);
      setLoading(false);
    });

    return () => {
      active = false;
      window.removeEventListener("storage", handleAuthChange);
      window.removeEventListener("finxai-auth-change", handleAuthChange);
      subscription.unsubscribe();
    };
  }, [supabase]);

  async function signOut() {
    localStorage.removeItem("finxai-demo-user");

    if (supabase) {
      await supabase.auth.signOut();
    }

    setEmail(null);
    onNavigate?.();
  }

  if (loading) {
    return <span className="px-3 text-sm text-slate-400">Checking session...</span>;
  }

  if (email) {
    return (
      <div className={compact ? "grid gap-3" : "flex items-center gap-3"}>
        <div className="min-w-0 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-4 py-2 text-sm text-emerald-50">
          <UserRound className="mr-2 inline h-4 w-4 align-[-0.15rem]" />
          <span className="inline-block max-w-[11rem] truncate align-bottom">{email}</span>
        </div>
        <Button type="button" variant="secondary" onClick={signOut}>
          <LogOut className="h-4 w-4" />
          Sign out
        </Button>
      </div>
    );
  }

  return (
    <div className={compact ? "grid grid-cols-2 gap-3" : "flex items-center gap-3"}>
      <Button asChild variant="ghost">
        <Link href="/login" onClick={onNavigate}>
          Log in
        </Link>
      </Button>
      <Button asChild>
        <Link href="/login" onClick={onNavigate}>
          Get started
        </Link>
      </Button>
    </div>
  );
}
