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
        "inline-flex items-center rounded-full border border-white/20 bg-[#121214] px-3 py-1 font-mono text-[11px] font-medium tracking-tight text-zinc-200 transition-colors hover:border-[#d5f66f] hover:text-[#d5f66f]",
        className
      )}
    >
      {children}
    </span>
  );
}
