"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BrandMark } from "@/components/brand-mark";
import { useCart } from "@/components/cart/cart-provider";
import { CartIcon, CloseIcon, MenuIcon } from "@/components/icons";
import { navItems } from "@/lib/site";
import { cn, formatPrice } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { itemCount, subtotal, openCart, isClient } = useCart();

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : href.startsWith("/#")
        ? false
        : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-cocoa-900/6 bg-cream-50/90 backdrop-blur-md">
      <div className="container-page flex h-17 items-center justify-between gap-4 sm:h-18">
        <div className="flex items-center gap-6">
          <BrandMark />

          <nav
            className="hidden items-center gap-1 rounded-full border border-cocoa-900/8 bg-white/80 p-1 shadow-[0_2px_10px_-4px_rgba(35,26,24,0.08)] md:flex"
            aria-label="Main navigation"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "rounded-full px-4 py-1.5 text-sm transition-all",
                  isActive(item.href)
                    ? "bg-peach-100 font-semibold text-brand-700"
                    : "font-medium text-cocoa-600 hover:bg-cream-50 hover:text-cocoa-900",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openCart}
            aria-label={
              isClient && itemCount > 0
                ? `Open cart, ${itemCount} items`
                : "Open cart"
            }
            className={cn(
              "relative inline-flex h-10 items-center justify-center gap-2 rounded-full border transition-all active:scale-[0.97]",
              isClient && itemCount > 0
                ? "border-brand-700/15 bg-brand-700 px-3.5 text-cream-50 shadow-button hover:bg-brand-800"
                : "w-10 border-cocoa-900/10 bg-white text-cocoa-700 shadow-soft hover:border-brand-700/25 hover:text-brand-700",
            )}
          >
            <CartIcon className="h-4.5 w-4.5 shrink-0" />
            {isClient && itemCount > 0 ? (
              <>
                <span className="hidden text-xs font-semibold sm:inline">
                  {formatPrice(subtotal)}
                </span>
                <span className="grid h-5 min-w-5 place-items-center rounded-full bg-mango-300 px-1.5 text-[0.6875rem] font-bold text-cocoa-900">
                  {itemCount > 99 ? "99+" : itemCount}
                </span>
              </>
            ) : null}
          </button>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-10 w-10 place-items-center rounded-full border border-cocoa-900/10 bg-white text-cocoa-700 shadow-soft transition hover:border-brand-700/25 hover:text-brand-700 md:hidden"
          >
            {open ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="animate-fade-in border-t border-cocoa-900/8 bg-cream-50/95 backdrop-blur-md md:hidden"
        >
          <nav
            className="container-page flex flex-col gap-1 py-3"
            aria-label="Mobile navigation"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-2xl px-4 py-3 text-base transition-colors",
                  isActive(item.href)
                    ? "bg-peach-100 font-semibold text-brand-700"
                    : "font-medium text-cocoa-700 hover:bg-white",
                )}
              >
                {item.label}
              </Link>
            ))}
            <div className="my-1 h-px bg-cocoa-900/8" />
            <Link
              href="/track-order"
              onClick={() => setOpen(false)}
              className="rounded-2xl px-4 py-3 text-base font-medium text-cocoa-600 transition hover:bg-white"
            >
              Track order
            </Link>
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="rounded-2xl px-4 py-3 text-base font-medium text-cocoa-400 transition hover:bg-white"
            >
              Owner login
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
