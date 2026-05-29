"use client";

import { ArrowRight, Bot, CheckCircle2, Play, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts";
import { Button } from "@/components/ui/button";
import { ChartFrame } from "@/components/ui/chart-frame";
import { GlassCard } from "@/components/ui/glass-card";
import { Progress } from "@/components/ui/progress";
import { chartData } from "@/lib/design";

const miniBars = [
  { day: "M", value: 44 },
  { day: "T", value: 51 },
  { day: "W", value: 35 },
  { day: "T", value: 62 },
  { day: "F", value: 39 },
  { day: "S", value: 72 },
  { day: "S", value: 58 },
];

export function Hero() {
  return (
    <section className="relative mx-auto w-full max-w-7xl px-5 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="absolute left-1/2 top-10 -z-10 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-cyan-300/12 blur-3xl" />
      <div className="absolute bottom-10 right-0 -z-10 h-[22rem] w-[22rem] rounded-full bg-violet-400/10 blur-3xl" />

      <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
          className="relative z-20 max-w-3xl"
        >
          <div className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-cyan-200/15 bg-cyan-200/8 px-4 py-2 text-sm text-cyan-100 shadow-[0_0_32px_rgba(34,211,238,0.1)] backdrop-blur-xl">
            <ShieldCheck className="h-4 w-4 shrink-0" />
            <span className="truncate">AI financial operating system for modern money</span>
          </div>

          <h1 className="font-manrope text-[clamp(2.75rem,7vw,5.9rem)] font-semibold leading-[0.98] tracking-normal text-white">
            AI financial command center.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            FinxAI turns expenses, budgets, cashflow, and savings into one clean operating surface that explains what changed and what to do next.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <a href="#quick-expense">
                Open command center
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <a href="#ai-insights">
                <Play className="h-4 w-4" />
                Watch preview
              </a>
            </Button>
          </div>

          <div className="mt-8 grid max-w-2xl gap-3 text-sm text-slate-300 sm:grid-cols-3">
            {["Realtime intelligence", "Anomaly detection", "Private by design"].map((item) => (
              <span key={item} className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-200" />
                {item}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.2, 0.8, 0.2, 1] }}
          className="relative mx-auto w-full max-w-[43rem] lg:max-w-none"
        >
          <div className="absolute -inset-6 rounded-[3rem] bg-[radial-gradient(circle_at_55%_18%,rgba(34,211,238,0.18),transparent_34%),radial-gradient(circle_at_20%_80%,rgba(167,139,250,0.14),transparent_34%)] blur-2xl" />

          <GlassCard className="glass-sheen relative overflow-hidden rounded-[1.75rem] border-white/14 bg-slate-950/62 p-3 shadow-[0_36px_110px_rgba(0,0,0,0.44)] sm:p-4">
            <div className="rounded-[1.55rem] border border-white/10 bg-[linear-gradient(145deg,rgba(255,255,255,0.09),rgba(255,255,255,0.035))] p-4 sm:p-5">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-2xl bg-cyan-300 text-slate-950 shadow-[0_0_36px_rgba(34,211,238,0.35)]">
                    <Bot className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-cyan-100">FinxAI Core</p>
                    <p className="font-manrope text-base font-semibold text-white sm:text-lg">Personal Mission Control</p>
                  </div>
                </div>
                <span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-xs font-semibold text-emerald-100">
                  Live model
                </span>
              </div>

              <div className="grid gap-3 md:grid-cols-[1fr_0.72fr]">
                <div className="rounded-[1.25rem] border border-white/10 bg-slate-950/46 p-4">
                  <div className="mb-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm text-slate-400">Financial health</p>
                      <p className="mt-1 font-manrope text-5xl font-semibold text-white">87</p>
                    </div>
                    <div className="rounded-full bg-cyan-300/10 px-3 py-1 text-sm text-cyan-100">+9 pts</div>
                  </div>
                  <Progress value={87} />
                  <div className="mt-4 h-52 sm:h-60">
                    <ChartFrame>
                      <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                        <AreaChart data={chartData}>
                          <defs>
                            <linearGradient id="heroSpend" x1="0" x2="0" y1="0" y2="1">
                              <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.5} />
                              <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                          <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
                          <Tooltip contentStyle={{ background: "#07111f", border: "1px solid rgba(255,255,255,.12)", borderRadius: 16, color: "#fff" }} />
                          <Area type="monotone" dataKey="spend" stroke="#22d3ee" fill="url(#heroSpend)" strokeWidth={3} />
                          <Area type="monotone" dataKey="saved" stroke="#a78bfa" fill="transparent" strokeWidth={3} />
                        </AreaChart>
                      </ResponsiveContainer>
                    </ChartFrame>
                  </div>
                </div>

                <div className="grid gap-3">
                  <div className="rounded-[1.25rem] border border-cyan-200/15 bg-cyan-300/8 p-4">
                    <div className="flex items-center gap-2 text-sm text-cyan-100">
                      <Sparkles className="h-4 w-4" />
                      AI recommendation
                    </div>
                    <h3 className="mt-3 text-xl font-semibold leading-tight text-white">Weekend delivery is driving the only active variance.</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-300">Cap the next two orders and move Rs 3.2k back into savings.</p>
                  </div>

                  <div className="rounded-[1.25rem] border border-white/10 bg-white/[0.055] p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <p className="text-sm font-semibold text-white">Category pulse</p>
                      <TrendingUp className="h-4 w-4 text-emerald-200" />
                    </div>
                    <div className="h-28">
                      <ChartFrame>
                        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                          <BarChart data={miniBars}>
                            <Bar dataKey="value" radius={[8, 8, 8, 8]} fill="#22d3ee" />
                          </BarChart>
                        </ResponsiveContainer>
                      </ChartFrame>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>

          <div className="mt-3 hidden grid-cols-3 gap-3 lg:grid">
            {[
              ["Safe to move", "Rs 12,500"],
              ["Risk level", "Low"],
              ["Sync status", "Live"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-[1rem] border border-white/10 bg-white/[0.045] px-4 py-3 backdrop-blur-xl">
                <p className="text-xs text-slate-400">{label}</p>
                <p className="mt-1 font-semibold text-white">{value}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
