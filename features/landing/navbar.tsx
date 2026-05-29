"use client";

import { Menu, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { AuthStatus } from "@/features/landing/auth-status";
import { navItems } from "@/lib/design";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-[#020713]/72 shadow-[0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-2xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 transition hover:opacity-90">
          <span className="grid h-10 w-10 place-items-center rounded-2xl border border-cyan-200/20 bg-cyan-300/10 shadow-[0_0_28px_rgba(34,211,238,0.18)]">
            <Sparkles className="h-5 w-5 text-cyan-200" />
          </span>
          <span className="font-manrope text-lg font-bold tracking-wide text-white">FinxAI</span>
        </Link>

        <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.035] p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] lg:flex">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(" ", "-")}`}
              className="rounded-full px-4 py-2 text-sm text-slate-300 transition duration-300 hover:bg-white/[0.06] hover:text-white"
            >
              {item}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <AuthStatus />
        </div>

        <button
          aria-label="Toggle navigation"
          className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.06] text-white transition hover:bg-white/[0.1] lg:hidden"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open ? (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-4 mb-4 rounded-3xl border border-white/10 bg-slate-950/92 p-4 shadow-[0_24px_80px_rgba(0,0,0,0.42)] backdrop-blur-2xl lg:hidden"
        >
          <div className="grid gap-2">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(" ", "-")}`}
                className="rounded-2xl px-4 py-3 text-slate-200 transition hover:bg-white/[0.06]"
                onClick={() => setOpen(false)}
              >
                {item}
              </a>
            ))}
          </div>
          <div className="mt-4">
            <AuthStatus compact onNavigate={() => setOpen(false)} />
          </div>
        </motion.div>
      ) : null}
    </header>
  );
}
