"use client";

import { usePathname } from "next/navigation";
import { useCart } from "@/components/cart/cart-provider";
import { ArrowRightIcon, CartIcon } from "@/components/icons";
import { FREE_DELIVERY_MIN_QUANTITY } from "@/lib/delivery";
import { formatPrice } from "@/lib/utils";

/**
 * Playful app-like sticky mobile cart pill shown on storefront pages when the
 * shopper has items in their cart. Preserves existing CartProvider state.
 */
export function MobileCartBar() {
  const pathname = usePathname();
  const { itemCount, subtotal, isOpen, isClient, openCart } = useCart();

  if (
    !isClient ||
    isOpen ||
    itemCount === 0 ||
    pathname.startsWith("/checkout") ||
    pathname.startsWith("/dashboard")
  ) {
    return null;
  }

  const remaining = Math.max(0, FREE_DELIVERY_MIN_QUANTITY - itemCount);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-3 z-40 px-4 sm:hidden">
      <button
        type="button"
        onClick={openCart}
        aria-label={`View cart, ${itemCount} items, subtotal ${formatPrice(subtotal)}`}
        className="pointer-events-auto animate-slide-up flex w-full items-center justify-between gap-3 rounded-full bg-brand-700 py-2.5 pl-3 pr-4 text-left text-cream-50 shadow-float ring-1 ring-white/15 transition active:scale-[0.98]"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-mango-300 text-cocoa-900">
            <CartIcon className="h-4.5 w-4.5" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-xs font-bold leading-tight text-cream-50">
              {itemCount} {itemCount === 1 ? "jar" : "jars"} ·{" "}
              {formatPrice(subtotal)}
            </p>
            <p className="truncate text-[0.6875rem] text-mango-200">
              {remaining === 0
                ? "Free delivery unlocked!"
                : `Add ${remaining} more for free delivery`}
            </p>
          </div>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-cream-50">
          Cart
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </span>
      </button>
    </div>
  );
}
