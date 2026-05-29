import {
  Activity,
  AudioLines,
  Bot,
  ChartNoAxesCombined,
  CircleDollarSign,
  CreditCard,
  Gauge,
  Landmark,
  PiggyBank,
  Radar,
  ReceiptText,
  ShieldAlert,
  Sparkles,
  Target,
  WalletCards,
  Zap,
} from "lucide-react";

export const navItems = ["Platform", "AI Insights", "Security", "Pricing"];

export const stats = [
  { value: "Rs 42Cr+", label: "cashflow analyzed monthly" },
  { value: "18%", label: "average expense reduction" },
  { value: "2.4s", label: "median anomaly detection" },
  { value: "99.9%", label: "sync reliability target" },
];

export const features = [
  {
    title: "Expense Tracking",
    description: "Auto-categorize card, UPI, wallet, and bank transactions into a clean financial timeline.",
    icon: ReceiptText,
  },
  {
    title: "AI Insights",
    description: "Narrative summaries turn raw transactions into plain-English decisions and next actions.",
    icon: Sparkles,
  },
  {
    title: "Smart Budgeting",
    description: "Adaptive envelopes learn pay cycles, seasonal costs, and upcoming commitments.",
    icon: WalletCards,
  },
  {
    title: "Financial Health Score",
    description: "A living score blends savings rate, debt pressure, budget adherence, and cash runway.",
    icon: Gauge,
  },
  {
    title: "Unusual Expense Detection",
    description: "Spot duplicate charges, subscription creep, merchant spikes, and risky spending patterns.",
    icon: ShieldAlert,
  },
  {
    title: "Reports & Analytics",
    description: "Boardroom-grade trends, category heatmaps, and exportable monthly intelligence.",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Voice Expense Entry",
    description: "Log cash spends conversationally with structured validation and instant tagging.",
    icon: AudioLines,
  },
  {
    title: "AI Assistant",
    description: "Ask what changed, where money leaked, or how to hit a target without spreadsheet work.",
    icon: Bot,
  },
  {
    title: "Budget Goals",
    description: "Turn travel, emergency funds, and debt payoff into paced goals with weekly nudges.",
    icon: Target,
  },
  {
    title: "Realtime Sync",
    description: "Supabase-backed realtime state keeps dashboards, alerts, and plans moving together.",
    icon: Zap,
  },
];

export const chartData = [
  { month: "Jan", spend: 62000, saved: 18000 },
  { month: "Feb", spend: 58000, saved: 22000 },
  { month: "Mar", spend: 64600, saved: 19400 },
  { month: "Apr", spend: 53500, saved: 26500 },
  { month: "May", spend: 49200, saved: 30800 },
  { month: "Jun", spend: 46800, saved: 33200 },
];

export const categoryData = [
  { name: "Food", value: 28, fill: "#38bdf8" },
  { name: "Rent", value: 32, fill: "#818cf8" },
  { name: "Travel", value: 15, fill: "#22d3ee" },
  { name: "Invest", value: 18, fill: "#a78bfa" },
  { name: "Other", value: 7, fill: "#64748b" },
];

export const aiInsights = [
  {
    eyebrow: "Pattern detected",
    title: "You spent 18% more on food this month.",
    body: "Three weekend delivery clusters created Rs 6,820 in variable spend. FinxAI recommends a weekday meal cap and one planned dining window.",
    icon: Radar,
  },
  {
    eyebrow: "Savings opportunity",
    title: "Reducing subscriptions could save Rs 2,000 monthly.",
    body: "Two overlapping streaming plans and one unused AI tool renewal were found in recurring payments.",
    icon: PiggyBank,
  },
  {
    eyebrow: "Cashflow forecast",
    title: "You can move Rs 12,500 into investments safely.",
    body: "Upcoming bills, rent, and buffer requirements remain covered through the next salary cycle.",
    icon: Landmark,
  },
];

export const testimonials = [
  {
    quote: "FinxAI feels like having a CFO quietly watching the edges of my money life.",
    name: "Aarav Mehta",
    role: "Product Lead, Bangalore",
  },
  {
    quote: "The anomaly alerts paid for the product in week one. It caught two billing issues I had missed.",
    name: "Isha Raman",
    role: "Founder, D2C Studio",
  },
  {
    quote: "It is calm, fast, and opinionated. Exactly what personal finance software usually is not.",
    name: "Nikhil Bose",
    role: "Engineering Manager",
  },
];

export const pricingPlans = [
  {
    name: "Core",
    price: "Rs 499",
    description: "For individuals who want automated clarity.",
    features: ["AI monthly summaries", "Budget goals", "Expense intelligence", "Realtime sync"],
  },
  {
    name: "Pro",
    price: "Rs 1,499",
    description: "For operators managing complex cashflow.",
    features: ["Anomaly detection", "Assistant chat", "Forecasting", "Priority insights"],
    featured: true,
  },
  {
    name: "Teams",
    price: "Custom",
    description: "For finance teams and founder offices.",
    features: ["Shared workspaces", "Approval flows", "Advanced exports", "Dedicated onboarding"],
  },
];

export const faqs = [
  {
    question: "Is FinxAI only an expense tracker?",
    answer: "No. Tracking is the input layer. The product focuses on insight generation, anomaly detection, forecasting, and financial decision support.",
  },
  {
    question: "How does Supabase fit into the platform?",
    answer: "Supabase powers authentication, Postgres storage, realtime updates, and secure user-scoped financial records.",
  },
  {
    question: "Can I use FinxAI without connected banks?",
    answer: "Yes. The product supports manual, voice, and imported expense flows, with bank sync designed as an integration layer.",
  },
  {
    question: "What makes the AI useful?",
    answer: "FinxAI turns spending deltas, merchant behavior, recurring charges, and savings runway into specific actions instead of generic tips.",
  },
];

export const dashboardMetrics = [
  { label: "Monthly spend", value: "Rs 46,800", delta: "-12.4%", icon: CreditCard },
  { label: "Health score", value: "87", delta: "+9 pts", icon: Activity },
  { label: "Safe to save", value: "Rs 12,500", delta: "this cycle", icon: CircleDollarSign },
];
