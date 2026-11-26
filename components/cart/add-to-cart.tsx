"use client";

import { useState } from "react";
import { useCart } from "@/components/cart/cart-provider";
import { CheckIcon, MinusIcon, PlusIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { clampQuantity, isInStock, maxQuantityFor } from "@/lib/cart";
import { FREE_DELIVERY_MIN_QUANTITY } from "@/lib/delivery";
import type { Product } from "@/lib/types";
import { cn, formatPrice } from "@/lib/utils";

const PACK_OPTIONS = [
  { qty: 1, label: "1 Jar", note: "Try it" },
  { qty: 3, label: "3 Jars", note: "Popular" },
  { qty: 5, label: "5 Jars", note: "Free Delivery" },
] as const;

export function AddToCart({
  product,
  compact = false,
}: {
  product: Product;
  compact?: boolean;
}) {
  const { addItem, openCart } = useCart();
  const inStock = isInStock(product);
  const max = maxQuantityFor(product);
  const [quantityText, setQuantityText] = useState("1");
  const [added, setAdded] = useState(false);

  const quantity = clampQuantity(Number.parseInt(quantityText, 10), max);
  const lineTotal = product.price * quantity;
  const earnsFreeDelivery = quantity >= FREE_DELIVERY_MIN_QUANTITY;

  function setQuantity(next: number) {
    setQuantityText(String(clampQuantity(next, max)));
  }

  function handleAdd() {
    if (!inStock) return;
    addItem(product, quantity);
    openCart();
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Bundle / pack quick-select pills */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-cocoa-500">
            Choose pack
          </span>
          {earnsFreeDelivery ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-mango-300/75 px-2.5 py-0.5 text-[0.6875rem] font-bold text-cocoa-900">
              Free delivery unlocked
            </span>
          ) : (
            <span className="text-[0.6875rem] font-medium text-cocoa-500">
              Free delivery from {FREE_DELIVERY_MIN_QUANTITY} jars
            </span>
          )}
        </div>

        <div
          className="grid grid-cols-3 gap-2"
          role="group"
          aria-label="Quick pack quantities"
        >
          {PACK_OPTIONS.map((pack) => {
            const disabled = !inStock || max < pack.qty;
            const selected = quantity === pack.qty;
            return (
              <button
                key={pack.qty}
                type="button"
                disabled={disabled}
                aria-pressed={selected}
                onClick={() => setQuantity(pack.qty)}
                className={cn(
                  "flex flex-col items-start rounded-2xl border px-3 py-2.5 text-left transition-all duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45",
                  selected
                    ? "border-brand-700 bg-peach-100 shadow-[0_4px_14px_-6px_rgba(94,15,26,0.28)]"
                    : "border-cocoa-900/10 bg-white hover:border-brand-700/30 hover:bg-peach-50/70",
                )}
              >
                <span className="flex w-full items-center justify-between gap-1">
                  <span className="text-xs font-bold text-cocoa-900 sm:text-sm">
                    {pack.label}
                  </span>
                  {pack.qty === 5 ? (
                    <span className="rounded-full bg-mango-300 px-1.5 py-0.5 text-[0.5625rem] font-extrabold uppercase tracking-wide text-cocoa-900">
                      Free
                    </span>
                  ) : null}
                </span>
                <span className="mt-0.5 text-xs font-semibold text-brand-700">
                  {formatPrice(product.price * pack.qty)}
                </span>
                <span className="mt-0.5 text-[0.625rem] text-cocoa-500">
                  {pack.note}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Quantity stepper + stock pill */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="inline-flex items-center rounded-full border border-cocoa-900/12 bg-cream-50 p-1">
          <button
            type="button"
            onClick={() => setQuantity(quantity - 1)}
            disabled={!inStock || quantity <= 1}
            aria-label="Kurangkan kuantiti"
            className="grid h-9 w-9 place-items-center rounded-full bg-white text-cocoa-800 shadow-[0_1px_3px_rgba(35,26,24,0.08)] transition hover:bg-peach-100 hover:text-brand-700 disabled:pointer-events-none disabled:opacity-40"
          >
            <MinusIcon className="h-4 w-4" />
          </button>

          <input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            value={quantityText}
            onChange={(event) =>
              setQuantityText(event.target.value.replace(/[^\d]/g, ""))
            }
            onBlur={() => setQuantity(quantity)}
            disabled={!inStock}
            aria-label="Kuantiti"
            className="h-9 w-12 border-0 bg-transparent text-center text-sm font-bold text-cocoa-900 focus:outline-none disabled:opacity-50"
          />

          <button
            type="button"
            onClick={() => setQuantity(quantity + 1)}
            disabled={!inStock || quantity >= max}
            aria-label="Tambah kuantiti"
            className="grid h-9 w-9 place-items-center rounded-full bg-white text-cocoa-800 shadow-[0_1px_3px_rgba(35,26,24,0.08)] transition hover:bg-peach-100 hover:text-brand-700 disabled:pointer-events-none disabled:opacity-40"
          >
            <PlusIcon className="h-4 w-4" />
          </button>
        </div>

        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
            inStock
              ? "bg-emerald-50 text-emerald-800"
              : "bg-cocoa-100 text-cocoa-500",
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              inStock ? "bg-emerald-500" : "bg-cocoa-400",
            )}
          />
          {inStock ? "In stock · Ready to ship" : "Out of stock"}
        </span>
      </div>

      {/* Primary Add CTA */}
      <Button
        type="button"
        size={compact ? "md" : "lg"}
        onClick={handleAdd}
        disabled={!inStock}
        className="w-full sm:w-auto"
      >
        {added ? (
          <>
            <CheckIcon className="h-4 w-4" />
            Added to cart
          </>
        ) : inStock ? (
          <>
            Add to cart · {formatPrice(lineTotal)}
          </>
        ) : (
          "Out of stock"
        )}
      </Button>
    </div>
  );
}
