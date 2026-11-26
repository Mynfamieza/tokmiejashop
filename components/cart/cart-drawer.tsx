"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import {
  ArrowRightIcon,
  BowlIcon,
  CheckIcon,
  CloseIcon,
  MinusIcon,
  PlusIcon,
  TrashIcon,
} from "@/components/icons";
import { useCart } from "@/components/cart/cart-provider";
import { buttonVariants } from "@/components/ui/button";
import {
  COD_DELIVERY_FEE,
  DELIVERY_FEE,
  FREE_DELIVERY_MIN_QUANTITY,
} from "@/lib/delivery";
import { cn, formatPrice } from "@/lib/utils";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    increment,
    decrement,
    removeItem,
    clearCart,
    subtotal,
    itemCount,
  } = useCart();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const panel = panelRef.current;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeCart();
        return;
      }
      if (event.key !== "Tab" || !panel) return;

      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || !panel.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !panel.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  const remainingForFree = Math.max(0, FREE_DELIVERY_MIN_QUANTITY - itemCount);
  const progressPct = Math.min(
    100,
    Math.round((itemCount / FREE_DELIVERY_MIN_QUANTITY) * 100),
  );

  return (
    <div className="fixed inset-0 z-[60]" role="presentation">
      <button
        type="button"
        aria-label="Close cart"
        onClick={closeCart}
        className="animate-fade-in absolute inset-0 h-full w-full cursor-default bg-cocoa-950/40 backdrop-blur-sm"
      />

      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className="animate-slide-in-right absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-cream-50 shadow-2xl sm:rounded-l-[2rem]"
      >
        <header className="flex items-center justify-between gap-4 border-b border-cocoa-900/8 px-5 py-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <h2 className="font-display text-xl font-semibold text-cocoa-900">
              Your cart
            </h2>
            <span
              aria-live="polite"
              className="rounded-full bg-peach-100 px-2.5 py-0.5 text-xs font-bold text-brand-700"
            >
              {itemCount} {itemCount === 1 ? "item" : "items"}
            </span>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="grid h-9 w-9 place-items-center rounded-full border border-cocoa-900/10 bg-white text-cocoa-600 shadow-soft transition hover:bg-peach-100 hover:text-brand-700"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </header>

        {items.length === 0 ? (
          <EmptyCart onBrowse={closeCart} />
        ) : (
          <>
            {/* Free delivery progress banner */}
            <div className="border-b border-cocoa-900/6 bg-peach-100/75 px-5 py-3.5 sm:px-6">
              <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                {remainingForFree === 0 ? (
                  <span className="inline-flex items-center gap-1.5 text-emerald-800">
                    <span className="grid h-4 w-4 place-items-center rounded-full bg-emerald-600 text-white">
                      <CheckIcon className="h-2.5 w-2.5" strokeWidth={3} />
                    </span>
                    You&apos;ve unlocked FREE delivery!
                  </span>
                ) : (
                  <span className="text-cocoa-800">
                    Add{" "}
                    <strong className="font-bold text-brand-700">
                      {remainingForFree} more{" "}
                      {remainingForFree === 1 ? "jar" : "jars"}
                    </strong>{" "}
                    for FREE delivery
                  </span>
                )}
                <span className="text-cocoa-500">
                  {Math.min(itemCount, FREE_DELIVERY_MIN_QUANTITY)}/
                  {FREE_DELIVERY_MIN_QUANTITY}
                </span>
              </div>
              <div
                aria-hidden="true"
                className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/90"
              >
                <div
                  className={cn(
                    "h-full rounded-full transition-all duration-300",
                    remainingForFree === 0 ? "bg-emerald-600" : "bg-brand-700",
                  )}
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            <ul className="flex flex-1 flex-col gap-3 overflow-y-auto px-5 py-4 sm:px-6">
              {items.map((item) => (
                <li
                  key={item.productId}
                  className="flex gap-3.5 rounded-[1.35rem] border border-cocoa-900/6 bg-white p-3.5 shadow-soft"
                >
                  <Link
                    href={`/products/${item.slug}`}
                    onClick={closeCart}
                    className="relative h-18 w-18 shrink-0 overflow-hidden rounded-2xl border border-cocoa-900/6 bg-peach-100"
                  >
                    {item.imageUrl ? (
                      <Image
                        src={item.imageUrl}
                        alt={item.name}
                        fill
                        sizes="72px"
                        className="object-cover"
                      />
                    ) : (
                      <span className="grid h-full w-full place-items-center text-brand-700/50">
                        <BowlIcon className="h-6 w-6" strokeWidth={1.4} />
                      </span>
                    )}
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/products/${item.slug}`}
                        onClick={closeCart}
                        className="line-clamp-2 font-display text-sm font-semibold text-cocoa-900 transition-colors hover:text-brand-700"
                      >
                        {item.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeItem(item.productId)}
                        aria-label={`Remove ${item.name} from cart`}
                        className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-cocoa-400 transition hover:bg-brand-50 hover:text-brand-700"
                      >
                        <TrashIcon className="h-4 w-4" />
                      </button>
                    </div>

                    <span className="mt-0.5 text-xs text-cocoa-500">
                      {formatPrice(item.price)} each
                    </span>

                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center rounded-full border border-cocoa-900/10 bg-cream-50 p-0.5">
                        <button
                          type="button"
                          onClick={() => decrement(item.productId)}
                          disabled={item.quantity <= 1}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="grid h-7 w-7 place-items-center rounded-full bg-white text-cocoa-700 shadow-sm transition hover:bg-peach-100 hover:text-brand-700 disabled:pointer-events-none disabled:opacity-40"
                        >
                          <MinusIcon className="h-3.5 w-3.5" />
                        </button>
                        <span
                          aria-live="polite"
                          className="w-8 text-center text-xs font-bold text-cocoa-900"
                        >
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => increment(item.productId)}
                          disabled={item.quantity >= item.maxQuantity}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="grid h-7 w-7 place-items-center rounded-full bg-white text-cocoa-700 shadow-sm transition hover:bg-peach-100 hover:text-brand-700 disabled:pointer-events-none disabled:opacity-40"
                        >
                          <PlusIcon className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="font-display text-sm font-bold text-brand-700">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="border-t border-cocoa-900/8 bg-white px-5 py-5 shadow-[0_-12px_28px_-20px_rgba(35,26,24,0.2)] sm:px-6">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-cocoa-500">Subtotal</span>
                <span
                  aria-live="polite"
                  className="font-display text-xl font-bold text-cocoa-900"
                >
                  {formatPrice(subtotal)}
                </span>
              </div>
              <p className="mt-1 text-xs text-cocoa-500">
                Delivery RM{DELIVERY_FEE.toFixed(2)} (Pay Now) or RM
                {COD_DELIVERY_FEE.toFixed(2)} (COD) · FREE for{" "}
                {FREE_DELIVERY_MIN_QUANTITY}+ jars.
              </p>

              <div className="mt-4 flex flex-col gap-2">
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className={cn(buttonVariants({ size: "lg" }), "w-full")}
                >
                  Checkout
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={closeCart}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "md" }),
                    "w-full",
                  )}
                >
                  Continue shopping
                </button>
                <button
                  type="button"
                  onClick={clearCart}
                  className="mt-1 text-xs font-medium text-cocoa-500 transition-colors hover:text-brand-700"
                >
                  Clear cart
                </button>
              </div>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}

function EmptyCart({ onBrowse }: { onBrowse: () => void }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
      <span className="grid h-16 w-16 place-items-center rounded-[1.5rem] bg-peach-100 text-brand-700 shadow-soft">
        <BowlIcon className="h-7 w-7" strokeWidth={1.5} />
      </span>
      <div className="flex flex-col gap-1">
        <p className="font-display text-xl font-semibold text-cocoa-900">
          Your cart is empty
        </p>
        <p className="text-sm text-cocoa-500">
          Add something delicious from the TokMieja pantry.
        </p>
      </div>
      <Link
        href="/products"
        onClick={onBrowse}
        className={cn(buttonVariants({ variant: "primary", size: "md" }))}
      >
        Browse the shop
        <ArrowRightIcon className="h-4 w-4" />
      </Link>
    </div>
  );
}
