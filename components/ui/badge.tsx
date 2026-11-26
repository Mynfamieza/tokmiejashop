import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant = "neutral" | "brand" | "accent" | "success";

const variants: Record<BadgeVariant, string> = {
  neutral:
    "bg-peach-100/90 text-cocoa-700 ring-1 ring-inset ring-cocoa-900/8",
  brand: "bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-700/15",
  accent:
    "bg-mango-300 text-cocoa-900 ring-1 ring-inset ring-mango-500/20",
  success:
    "bg-emerald-50 text-emerald-800 ring-1 ring-inset ring-emerald-600/15",
};

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: BadgeVariant;
};

export function Badge({
  variant = "neutral",
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
