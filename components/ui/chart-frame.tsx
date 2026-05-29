"use client";

import { useEffect, useState } from "react";
import { cn } from "@/utils/cn";

export function ChartFrame({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className={cn("h-full min-h-0 w-full min-w-0", className)}>
      {mounted ? children : <div className="h-full w-full animate-pulse rounded-2xl bg-white/[0.045]" />}
    </div>
  );
}
