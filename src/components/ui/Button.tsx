import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-slate-50 text-slate-950 border border-white hover:bg-white shadow-[0_0_0_1px_rgba(255,255,255,0.2),0_12px_32px_-10px_rgba(96,165,250,0.45)] hover:shadow-[0_0_0_1px_rgba(255,255,255,0.35),0_14px_38px_-8px_rgba(139,92,246,0.55)]",
  secondary:
    "bg-white/[0.04] text-slate-100 hover:bg-white/[0.08] border border-white/[0.12] hover:border-white/[0.24] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] backdrop-blur-md",
  ghost:
    "bg-transparent text-slate-300 hover:text-white hover:bg-white/[0.05] border border-transparent",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-xs",
  md: "h-10 px-4.5 text-sm",
  lg: "h-11.5 px-6 text-sm",
};

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[-0.01em] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#05060a] disabled:opacity-50 disabled:pointer-events-none cursor-pointer whitespace-nowrap";

interface ButtonProps extends ComponentPropsWithoutRef<"button"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
      {...props}
    />
  );
}

interface LinkButtonProps extends ComponentPropsWithoutRef<typeof Link> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function LinkButton({
  variant = "primary",
  size = "md",
  className,
  ...props
}: LinkButtonProps) {
  return (
    <Link
      className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
      {...props}
    />
  );
}
