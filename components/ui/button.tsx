import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/utils/cn";

const buttonVariants = cva(
  "inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 text-sm font-semibold outline-none transition duration-300 ease-out focus-visible:ring-2 focus-visible:ring-cyan-300/70 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-cyan-300 text-slate-950 shadow-[0_0_32px_rgba(34,211,238,0.28)] hover:-translate-y-0.5 hover:bg-cyan-200 hover:shadow-[0_0_44px_rgba(34,211,238,0.38)]",
        secondary:
          "border border-white/12 bg-white/[0.06] text-white backdrop-blur-xl hover:-translate-y-0.5 hover:border-cyan-200/40 hover:bg-white/[0.1] hover:shadow-[0_0_34px_rgba(34,211,238,0.12)]",
        ghost: "text-slate-300 hover:bg-white/[0.06] hover:text-white",
      },
      size: {
        default: "h-11 px-5",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-7 text-base",
        icon: "h-11 w-11 px-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";

  return <Comp className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}
