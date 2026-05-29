"use client";

import { ArrowLeft, LockKeyhole } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";

const demoUserKey = "finxai-demo-user";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    if (password.length < 6) {
      setMessage("Use at least 6 characters for the password.");
      return;
    }

    localStorage.setItem(demoUserKey, email);
    window.dispatchEvent(new Event("finxai-auth-change"));
    router.push("/");
    router.refresh();
  }

  return (
    <main className="grid min-h-screen place-items-center bg-[#020713] px-5 py-10 text-white">
      <div className="w-full max-w-md">
        <Button asChild variant="ghost" className="mb-5 px-0">
          <Link href="/">
            <ArrowLeft className="h-4 w-4" />
            Back home
          </Link>
        </Button>
        <GlassCard className="p-6 sm:p-8">
          <div className="mb-6 grid h-12 w-12 place-items-center rounded-2xl bg-cyan-300 text-slate-950">
            <LockKeyhole className="h-5 w-5" />
          </div>
          <h1 className="font-manrope text-3xl font-semibold">Log in to FinxAI</h1>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            Development login is local, so there is no Supabase email confirmation or rate limit.
          </p>

          <form onSubmit={onSubmit} className="mt-7 grid gap-4">
            <input
              required
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              className="h-12 rounded-2xl border border-white/10 bg-slate-950/45 px-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-200/40 focus:bg-slate-950/65"
            />
            <input
              required
              minLength={6}
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Password"
              className="h-12 rounded-2xl border border-white/10 bg-slate-950/45 px-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-200/40 focus:bg-slate-950/65"
            />
            <Button type="submit">
              <LockKeyhole className="h-4 w-4" />
              Continue to app
            </Button>
          </form>

          <p className="mt-4 min-h-5 text-sm text-cyan-100">{message}</p>
        </GlassCard>
      </div>
    </main>
  );
}
