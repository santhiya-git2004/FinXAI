"use client";

import {
  ArrowRight,
  Check,
  CircleDollarSign,
  Clock3,
  Plus,
  Search,
  Sparkles,
  TrendingDown,
} from "lucide-react";
import { motion } from "framer-motion";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Cell,
  CartesianGrid,
  Pie,
  PieChart,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { ChartFrame } from "@/components/ui/chart-frame";
import { GlassCard } from "@/components/ui/glass-card";
import {
  aiInsights,
  categoryData,
  chartData,
  dashboardMetrics,
  faqs,
  features,
  pricingPlans,
  stats,
  testimonials,
} from "@/lib/design";
import { useCountUp } from "@/hooks/use-count-up";
import { QuickExpenseForm } from "@/features/landing/quick-expense-form";
import { AiChat } from "@/features/landing/ai-chat";
import { FinancialIntelligence } from "@/features/landing/financial-intelligence";
import { FinancialPlanner } from "@/features/landing/financial-planner";

function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="section-kicker">{eyebrow}</p>
      <h2 className="mt-4 font-manrope text-[clamp(2.15rem,4.4vw,3.85rem)] font-semibold leading-[1.06] tracking-normal text-white">
        {title}
      </h2>
      <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">{description}</p>
    </div>
  );
}

export function TrustedStats() {
  const health = useCountUp(87);

  return (
    <section className="premium-section pt-4">
      <div className="grid items-end gap-5 lg:grid-cols-[0.75fr_1.25fr]">
        <div className="rounded-[1.35rem] border border-white/10 bg-white/[0.045] p-6 backdrop-blur-xl">
          <p className="section-kicker">Realtime calibration</p>
          <p className="mt-4 max-w-md text-lg leading-8 text-white sm:text-xl">
            FinxAI keeps a living read on health score, savings runway, and category drift.
          </p>
          <div className="mt-6 inline-flex rounded-full border border-cyan-200/20 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-100">
            Live score preview: {health}
          </div>
        </div>

        <GlassCard className="glass-sheen grid overflow-hidden p-px sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div key={stat.label} className="min-h-[8.5rem] bg-slate-950/45 p-6 sm:p-7">
              <p className="font-manrope text-2xl font-semibold text-white sm:text-3xl">{stat.value}</p>
              <p className="mt-3 text-sm leading-6 text-slate-400">{stat.label}</p>
              <div className="mt-6 h-1.5 rounded-full bg-white/[0.06]">
                <div className="h-full rounded-full bg-cyan-300/70" style={{ width: `${62 + index * 9}%` }} />
              </div>
            </div>
          ))}
        </GlassCard>
      </div>
    </section>
  );
}

export function FeaturesSection() {
  return (
    <section id="platform" className="premium-section">
      <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
        <SectionHeader
          align="left"
          eyebrow="Platform"
          title="A financial system that thinks in patterns."
          description="Tracking is only the input layer. FinxAI connects transaction rhythm, cash runway, recurring pressure, and savings intent into one calm operating surface."
        />
        <div className="rounded-[1.35rem] border border-cyan-200/15 bg-cyan-300/8 p-5 text-sm leading-6 text-cyan-50 backdrop-blur-xl">
          Built for daily money decisions: quiet enough to trust, specific enough to act on. Every module is designed to reduce noise and surface the next best action.
        </div>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const wide = index === 1 || index === 4;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: index * 0.025, duration: 0.55 }}
                className={`glass-sheen group min-h-[17rem] rounded-[1.35rem] border border-white/10 bg-white/[0.045] p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-200/30 hover:bg-white/[0.075] ${
                  wide ? "xl:col-span-2" : ""
                }`}
              >
                <div className="mb-7 grid h-11 w-11 place-items-center rounded-2xl bg-cyan-300/10 text-cyan-200 transition group-hover:shadow-[0_0_28px_rgba(34,211,238,0.18)]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-manrope text-lg font-semibold text-white">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">{feature.description}</p>
              </motion.div>
            );
          })}
      </div>
    </section>
  );
}

export function DashboardPreview() {
  const heat = Array.from({ length: 35 }, (_, index) => (index * 17 + 23) % 100);

  return (
    <section className="premium-section">
      <div className="absolute inset-x-0 top-16 -z-10 mx-auto h-[36rem] max-w-5xl rounded-full bg-cyan-300/10 blur-3xl" />
      <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-center">
        <SectionHeader
          align="left"
          eyebrow="Mission Control"
          title="Your money, modeled as a living system."
          description="Track income, expenses, savings targets, emergency runway, budget pressure, and next-best financial actions in one operating surface."
        />
        <div className="grid gap-3 sm:grid-cols-3">
          {dashboardMetrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <GlassCard key={metric.label} className="p-5 hover:-translate-y-1 hover:border-cyan-200/30">
                <Icon className="h-5 w-5 text-cyan-200" />
                <p className="mt-4 text-sm text-slate-400">{metric.label}</p>
                <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
                  <p className="font-manrope text-2xl font-semibold text-white">{metric.value}</p>
                  <span className="text-sm text-emerald-200">{metric.delta}</span>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>

      <div className="mt-10">
        <FinancialIntelligence />
      </div>

      <GlassCard className="relative mt-10 overflow-hidden rounded-[1.75rem] border-white/14 bg-slate-950/54 p-3 shadow-[0_42px_130px_rgba(0,0,0,0.46)] sm:p-4 lg:p-5">
        <div className="grid gap-4 lg:grid-cols-[14rem_minmax(0,1fr)_18rem]">
          <aside className="rounded-[1.35rem] border border-white/10 bg-slate-950/50 p-4">
            <div className="mb-6 flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-2xl bg-cyan-300 text-slate-950">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-slate-400">Workspace</p>
                <p className="font-semibold text-white">Personal OS</p>
              </div>
            </div>
            {["Overview", "Transactions", "Budgets", "AI Lab", "Reports"].map((item, index) => (
              <div
                key={item}
                className={`mb-2 rounded-2xl px-4 py-3 text-sm transition ${
                  index === 0 ? "bg-white/10 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]" : "text-slate-400 hover:bg-white/[0.05] hover:text-white"
                }`}
              >
                {item}
              </div>
            ))}
            <Button asChild className="mt-6 w-full" variant="secondary">
              <a href="#quick-expense">
                <Plus className="h-4 w-4" />
                Add expense
              </a>
            </Button>
          </aside>

          <div className="grid min-w-0 gap-4">
            <div className="grid items-stretch gap-4 xl:grid-cols-[1fr_15rem]">
              <div className="rounded-[1.35rem] border border-white/10 bg-[linear-gradient(145deg,rgba(255,255,255,0.075),rgba(255,255,255,0.03))] p-5">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-white">Realtime cashflow analytics</p>
                    <p className="mt-1 text-sm text-slate-400">Spend velocity vs savings runway</p>
                  </div>
                  <div className="flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/45 px-3 py-2 text-sm text-slate-300">
                    <Search className="h-4 w-4" />
                    Analyze
                  </div>
                </div>
                <div className="h-64 sm:h-72">
                  <ChartFrame>
                    <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                      <AreaChart data={chartData}>
                        <defs>
                          <linearGradient id="dashSpend" x1="0" x2="0" y1="0" y2="1">
                            <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.44} />
                            <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                        <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
                        <Tooltip contentStyle={{ background: "#07111f", border: "1px solid rgba(255,255,255,.12)", borderRadius: 16, color: "#fff" }} />
                        <Area type="monotone" dataKey="spend" stroke="#38bdf8" fill="url(#dashSpend)" strokeWidth={3} />
                        <Area type="monotone" dataKey="saved" stroke="#a78bfa" fill="transparent" strokeWidth={3} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </ChartFrame>
                </div>
              </div>

              <div className="grid gap-4">
                <div className="rounded-[1.35rem] border border-cyan-200/15 bg-cyan-300/8 p-5">
                  <p className="text-sm text-cyan-100">AI summary</p>
                  <h3 className="mt-3 text-xl font-semibold text-white">Spending pressure is easing.</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">Utilities normalized and travel is 22% under forecast. Food remains the only elevated category.</p>
                </div>
                <div className="rounded-[1.35rem] border border-white/10 bg-white/[0.045] p-5">
                  <p className="font-semibold text-white">Budget heatmap</p>
                  <div className="mt-4 grid grid-cols-7 gap-2">
                    {heat.map((value, index) => (
                      <div key={index} className="aspect-square rounded-md bg-cyan-300/10" style={{ opacity: 0.22 + value / 135 }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-[0.8fr_1.2fr]">
              <div className="rounded-[1.35rem] border border-white/10 bg-white/[0.045] p-5">
                <p className="font-semibold text-white">Category mix</p>
                <div className="mt-4 h-40 sm:h-44">
                  <ChartFrame>
                    <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                      <PieChart>
                        <Pie data={categoryData} dataKey="value" innerRadius={48} outerRadius={72} paddingAngle={4}>
                          {categoryData.map((entry) => (
                            <Cell key={entry.name} fill={entry.fill} />
                          ))}
                        </Pie>
                        <Tooltip contentStyle={{ background: "#07111f", border: "1px solid rgba(255,255,255,.12)", borderRadius: 16, color: "#fff" }} />
                      </PieChart>
                    </ResponsiveContainer>
                  </ChartFrame>
                </div>
              </div>

              <div className="rounded-[1.35rem] border border-white/10 bg-slate-950/42 p-5">
                <div className="mb-5 flex items-center justify-between">
                  <p className="font-semibold text-white">Weekly variance</p>
                  <TrendingDown className="h-4 w-4 text-emerald-200" />
                </div>
                <div className="h-40 sm:h-44">
                  <ChartFrame>
                    <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                      <BarChart data={chartData}>
                        <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
                        <Tooltip contentStyle={{ background: "#07111f", border: "1px solid rgba(255,255,255,.12)", borderRadius: 16, color: "#fff" }} />
                        <Bar dataKey="spend" fill="#38bdf8" radius={[10, 10, 0, 0]} />
                        <Bar dataKey="saved" fill="#8b5cf6" radius={[10, 10, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </ChartFrame>
                </div>
              </div>
            </div>
          </div>

          <aside className="grid gap-4">
            <QuickExpenseForm />
            <FinancialPlanner />
            <div className="rounded-[1.35rem] border border-emerald-300/20 bg-emerald-300/10 p-5">
              <div className="flex items-center gap-2 text-sm text-emerald-100">
                <CircleDollarSign className="h-4 w-4" />
                Next best action
              </div>
              <p className="mt-3 text-2xl font-semibold text-white">Move Rs 12.5k</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">Safe after payroll, rent, utility reserve, and emergency buffer.</p>
            </div>
            <div className="rounded-[1.35rem] border border-white/10 bg-white/[0.045] p-5">
              <div className="flex items-center gap-2 text-sm text-slate-300">
                <Clock3 className="h-4 w-4 text-cyan-200" />
                Model refresh
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-400">Last synced 2.4s ago across 184 transactions and 9 recurring merchants.</p>
            </div>
          </aside>
        </div>
      </GlassCard>
    </section>
  );
}

export function AiInsightsSection() {
  return (
    <section id="ai-insights" className="premium-section">
      <div className="grid gap-10 lg:grid-cols-[1.04fr_0.96fr] lg:items-center">
        <div className="order-2 grid gap-4 lg:order-1">
          {aiInsights.map((insight) => {
            const Icon = insight.icon;
            return (
              <GlassCard
                key={insight.title}
                className="glass-sheen p-6 hover:-translate-y-1 hover:border-cyan-200/30"
              >
                <div className="flex gap-5">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-violet-300/10 text-violet-200">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">{insight.eyebrow}</p>
                    <h3 className="mt-2 text-lg font-semibold leading-7 text-white">{insight.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-300">{insight.body}</p>
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>

        <div className="order-1 lg:order-2">
          <SectionHeader
            align="left"
            eyebrow="AI Intelligence"
            title="Decisions, not dashboards."
            description="FinxAI reads financial behavior and turns it into confident, specific guidance with clear reasons."
          />
          <AiChat />
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section id="security" className="premium-section">
      <div className="grid gap-10 lg:grid-cols-[0.86fr_1.14fr] lg:items-start">
        <SectionHeader
          align="left"
          eyebrow="Trusted Experience"
          title="Calm enough for daily use. Sharp enough for costly decisions."
          description="Designed for people who want financial clarity without spreadsheet rituals or noisy notifications."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {testimonials.map((item, index) => (
            <GlassCard key={item.name} className={`p-6 ${index === 2 ? "md:col-span-2" : ""}`}>
              <div className="mb-6 h-20">
                <ChartFrame>
                  <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                    <RadialBarChart innerRadius="72%" outerRadius="100%" data={[{ value: 76 + index * 5, fill: "#22d3ee" }]}>
                      <RadialBar dataKey="value" cornerRadius={12} background />
                    </RadialBarChart>
                  </ResponsiveContainer>
                </ChartFrame>
              </div>
              <p className="text-base leading-8 text-white sm:text-lg">&ldquo;{item.quote}&rdquo;</p>
              <p className="mt-6 font-semibold text-cyan-100">{item.name}</p>
              <p className="mt-1 text-sm text-slate-400">{item.role}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PricingFaqFooter() {
  return (
    <>
      <section id="pricing" className="premium-section">
        <SectionHeader
          eyebrow="Pricing"
          title="Premium intelligence without financial theatre."
          description="Choose the layer of automation that matches your financial complexity."
        />
        <div className="mt-12 grid items-stretch gap-4 lg:grid-cols-[0.92fr_1.16fr_0.92fr]">
          {pricingPlans.map((plan) => (
            <GlassCard
              key={plan.name}
              className={`glass-sheen flex h-full flex-col p-6 ${
                plan.featured ? "border-cyan-200/35 bg-cyan-300/8 shadow-[0_0_70px_rgba(34,211,238,0.14)]" : ""
              }`}
            >
              <p className="text-sm font-semibold text-cyan-200">{plan.name}</p>
              <div className="mt-4 flex items-end gap-2">
                <span className="font-manrope text-3xl font-semibold text-white sm:text-4xl">{plan.price}</span>
                {plan.price !== "Custom" ? <span className="pb-1 text-slate-400">/mo</span> : null}
              </div>
              <p className="mt-4 min-h-14 text-sm leading-6 text-slate-300">{plan.description}</p>
              <div className="mt-6 grid gap-3">
                {plan.features.map((feature) => (
                  <span key={feature} className="flex items-center gap-3 text-sm text-slate-200">
                    <Check className="h-4 w-4 shrink-0 text-cyan-200" />
                    {feature}
                  </span>
                ))}
              </div>
              <Button asChild className="mt-auto w-full" variant={plan.featured ? "primary" : "secondary"}>
                <a href={`mailto:hello@finxai.app?subject=FinxAI ${encodeURIComponent(plan.name)} plan`}>
                  Choose {plan.name}
                </a>
              </Button>
            </GlassCard>
          ))}
        </div>
      </section>

      <section className="premium-section grid gap-10 lg:grid-cols-[0.78fr_1.22fr]">
        <div>
          <p className="section-kicker">FAQ</p>
          <h2 className="mt-4 font-manrope text-[clamp(2.1rem,4vw,3.6rem)] font-semibold leading-tight text-white">
            Built for trust, speed, and clarity.
          </h2>
        </div>
        <GlassCard className="px-6">
          <Accordion type="single" collapsible defaultValue="item-0">
            {faqs.map((faq, index) => (
              <AccordionItem key={faq.question} value={`item-${index}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </GlassCard>
      </section>

      <section className="premium-section py-10 sm:py-14">
        <GlassCard className="glass-sheen relative overflow-hidden rounded-[2rem] p-8 md:p-12">
          <div className="absolute inset-y-0 right-0 w-2/3 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.2),transparent_58%)]" />
          <div className="relative max-w-2xl">
            <p className="section-kicker">Final CTA</p>
            <h2 className="mt-4 font-manrope text-[clamp(2.15rem,4.6vw,4.1rem)] font-semibold leading-[1.06] text-white">
              Start operating your money with intelligence.
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-300 sm:text-lg">
              Launch the calm command center for spending, savings, budgets, and AI financial insight.
            </p>
            <Button asChild className="mt-8" size="lg">
              <a href="/login">
                Get started
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </GlassCard>
      </section>

      <footer className="mx-auto max-w-7xl px-6 pb-10 pt-4 text-sm text-slate-400 lg:px-8">
        <div className="hairline mb-8" />
        <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr_0.9fr] md:items-start">
          <div>
            <p className="font-manrope text-lg font-semibold text-white">FinxAI</p>
            <p className="mt-3 max-w-md leading-6">
              AI financial operating system for expense intelligence, savings optimization, and cashflow clarity.
            </p>
          </div>
          <div className="grid gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-100">Platform</p>
            <a href="#platform" className="transition hover:text-white">Product intelligence</a>
            <a href="#ai-insights" className="transition hover:text-white">AI insights</a>
            <a href="#pricing" className="transition hover:text-white">Pricing</a>
          </div>
          <div className="grid gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-100">Company</p>
            <a href="mailto:hello@finxai.app" className="transition hover:text-white">hello@finxai.app</a>
            <span>Private beta</span>
            <span>Built for secure financial workflows</span>
          </div>
        </div>
        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>(c) 2026 FinxAI. All rights reserved.</span>
          <span>Premium AI fintech interface</span>
        </div>
      </footer>
    </>
  );
}
