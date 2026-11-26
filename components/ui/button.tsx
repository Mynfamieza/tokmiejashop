import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "primary"
  | "accent"
  | "outline"
  | "soft"
  | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-[transform,background-color,color,box-shadow,border-color] duration-200 ease-out active:scale-[0.97] disabled:pointer-events-none disabled:opacity-55";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-700 text-cream-50 shadow-button hover:bg-brand-800 hover:-translate-y-0.5",
  accent:
    "bg-mango-300 text-cocoa-900 shadow-[0_10px_22px_-12px_rgba(213,145,66,0.65)] hover:bg-mango-400 hover:-translate-y-0.5",
  outline:
    "border border-cocoa-900/12 bg-white/90 text-cocoa-900 shadow-[0_1px_2px_rgba(35,26,24,0.03)] hover:border-brand-700/35 hover:bg-white",
  soft: "bg-peach-100 text-brand-700 hover:bg-peach-200/80",
  ghost: "text-cocoa-700 hover:bg-peach-100/80 hover:text-cocoa-900",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-xs sm:text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-13 px-7 text-base",
};

export function buttonVariants({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}): string {
  return cn(base, variants[variant], sizes[size], className);
}

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function Button({
  variant,
  size,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonVariants({ variant, size, className })}
      {...props}
    />
  );
}
