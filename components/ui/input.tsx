import type {
  InputHTMLAttributes,
  LabelHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import { cn } from "@/lib/utils";

export const inputClassName =
  "h-12 w-full rounded-2xl border border-cocoa-900/12 bg-white px-4 text-base text-cocoa-900 placeholder:text-cocoa-400 shadow-[0_1px_2px_rgba(35,26,24,0.03)] transition focus:border-brand-700 focus:outline-none focus:ring-4 focus:ring-brand-700/10 disabled:opacity-60";

export function Input({
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(inputClassName, className)} {...props} />;
}

export function Textarea({
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(inputClassName, "h-auto min-h-28 py-3.5", className)}
      {...props}
    />
  );
}

export function Label({
  className,
  ...props
}: LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn("text-sm font-semibold text-cocoa-800", className)}
      {...props}
    />
  );
}

export function FieldError({
  id,
  children,
}: {
  id?: string;
  children?: string | null;
}) {
  if (!children) return null;
  return (
    <p id={id} role="alert" className="text-sm font-medium text-brand-700">
      {children}
    </p>
  );
}
