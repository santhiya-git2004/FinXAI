import * as React from "react";
import { cn } from "@/utils/cn";

export function GlassCard({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-[1.5rem] border border-white/10 bg-white/[0.055] shadow-[0_24px_80px_rgba(0,0,0,0.28)] backdrop-blur-2xl transition duration-300 ease-out",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
