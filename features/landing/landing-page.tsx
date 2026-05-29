"use client";

import { AmbientBackground } from "@/features/landing/ambient-background";
import { Hero } from "@/features/landing/hero";
import { Navbar } from "@/features/landing/navbar";
import {
  AiInsightsSection,
  DashboardPreview,
  FeaturesSection,
  PricingFaqFooter,
  Testimonials,
  TrustedStats,
} from "@/features/landing/sections";

export function LandingPage() {
  return (
    <>
      <AmbientBackground />
      <Navbar />
      <main>
        <Hero />
        <TrustedStats />
        <FeaturesSection />
        <DashboardPreview />
        <AiInsightsSection />
        <Testimonials />
        <PricingFaqFooter />
      </main>
    </>
  );
}
