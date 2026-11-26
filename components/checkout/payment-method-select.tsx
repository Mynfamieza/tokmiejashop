"use client";

import { PAYMENT_METHOD_LABELS, type PaymentMethod } from "@/lib/delivery";
import { cn } from "@/lib/utils";

export function PaymentMethodSelect({
  value,
  onChange,
  codAvailable,
  disabled,
}: {
  value: PaymentMethod;
  onChange: (value: PaymentMethod) => void;
  codAvailable: boolean;
  disabled?: boolean;
}) {
  return (
    <fieldset className="flex flex-col gap-3.5">
      <legend className="font-display text-xl font-semibold text-cocoa-900">
        Payment method
      </legend>

      <label
        className={cn(
          "flex items-start gap-3.5 rounded-2xl border p-4 transition-all",
          value === "pay_now"
            ? "border-brand-700 bg-peach-100/80 shadow-[0_6px_18px_-10px_rgba(94,15,26,0.28)]"
            : "border-cocoa-900/10 bg-cream-50/60 hover:border-brand-700/30 hover:bg-white",
          disabled ? "cursor-not-allowed opacity-70" : "cursor-pointer",
        )}
      >
        <input
          type="radio"
          name="payment_method"
          value="pay_now"
          checked={value === "pay_now"}
          onChange={() => onChange("pay_now")}
          disabled={disabled}
          className="mt-1 h-4 w-4 accent-brand-700 focus:ring-brand-700/20"
        />
        <span>
          <span className="block text-sm font-bold text-cocoa-900">
            {PAYMENT_METHOD_LABELS.pay_now}
          </span>
          <span className="mt-0.5 block text-xs leading-relaxed text-cocoa-500">
            DuitNow QR akan dipaparkan selepas pesanan disahkan. Masukkan
            jumlah tepat dalam aplikasi bank; bayaran disemak secara manual.
          </span>
        </span>
      </label>

      <label
        className={cn(
          "flex items-start gap-3.5 rounded-2xl border p-4 transition-all",
          !codAvailable
            ? "cursor-not-allowed border-cocoa-900/8 bg-cream-50 opacity-65"
            : value === "cod"
              ? "cursor-pointer border-brand-700 bg-peach-100/80 shadow-[0_6px_18px_-10px_rgba(94,15,26,0.28)]"
              : "cursor-pointer border-cocoa-900/10 bg-cream-50/60 hover:border-brand-700/30 hover:bg-white",
        )}
      >
        <input
          type="radio"
          name="payment_method"
          value="cod"
          checked={value === "cod"}
          onChange={() => onChange("cod")}
          disabled={disabled || !codAvailable}
          className="mt-1 h-4 w-4 accent-brand-700 focus:ring-brand-700/20"
        />
        <span>
          <span className="block text-sm font-bold text-cocoa-900">
            {PAYMENT_METHOD_LABELS.cod}
          </span>
          <span className="mt-0.5 block text-xs leading-relaxed text-cocoa-500">
            {codAvailable
              ? "Pay when your order is handed over."
              : "Available for Kulim addresses only."}
          </span>
        </span>
      </label>
    </fieldset>
  );
}
