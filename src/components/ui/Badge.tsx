import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  className?: string;
}

export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] font-medium tracking-tight text-slate-300 transition-colors hover:border-blue-400/30 hover:text-cyan-200",
        className
      )}
    >
      {children}
    </span>
  );
}
