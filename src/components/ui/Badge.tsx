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
        "inline-flex items-center rounded-full border border-white/[0.09] bg-white/[0.03] px-3 py-1 font-mono text-[11px] font-medium tracking-tight text-slate-300 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] transition-colors hover:border-blue-400/35 hover:bg-blue-500/[0.08] hover:text-cyan-200",
        className
      )}
    >
      {children}
    </span>
  );
}
