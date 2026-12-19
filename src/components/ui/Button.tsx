import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[#d5f66f] text-[#121214] border-2 border-[#d5f66f] font-semibold hover:bg-[#e1fb8b] hover:shadow-[4px_4px_0_0_#ffffff] hover:-translate-x-0.5 hover:-translate-y-0.5",
  secondary:
    "bg-transparent text-white border-2 border-white/25 hover:border-white hover:bg-white/[0.06] hover:shadow-[4px_4px_0_0_#6c72ff] hover:-translate-x-0.5 hover:-translate-y-0.5",
  ghost:
    "bg-transparent text-[#d5f66f] hover:text-white border-2 border-transparent hover:underline underline-offset-4",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-xs",
  md: "h-10 px-5 text-sm",
  lg: "h-12 px-6 text-sm",
};

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d5f66f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#121214] disabled:opacity-50 disabled:pointer-events-none cursor-pointer whitespace-nowrap";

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
