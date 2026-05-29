"use client";

import { RotateCcw } from "lucide-react";
import { AmbientBackground } from "@/features/landing/ambient-background";
import { Button } from "@/components/ui/button";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <>
      <AmbientBackground />
      <div className="grid min-h-screen place-items-center px-6">
        <div className="max-w-lg rounded-[1.5rem] border border-white/10 bg-white/[0.055] p-8 text-center backdrop-blur-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-200">FinxAI recovered state</p>
          <h1 className="mt-4 font-manrope text-3xl font-semibold text-white">The intelligence layer paused.</h1>
          <p className="mt-4 leading-7 text-slate-300">
            Refresh the command center and FinxAI will rebuild the dashboard view.
          </p>
          <Button className="mt-8" onClick={reset}>
            <RotateCcw className="h-4 w-4" />
            Retry
          </Button>
        </div>
      </div>
    </>
  );
}
