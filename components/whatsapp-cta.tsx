"use client";

import { usePathname } from "next/navigation";
import { useCart } from "@/components/cart/cart-provider";
import { WhatsAppIcon } from "@/components/icons";
import {
  WHATSAPP_DEFAULT_MESSAGE,
  getWhatsAppLink,
} from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

/** Subtle footer link (all viewports). Hidden when not configured. */
export function WhatsAppFooterLink() {
  const href = getWhatsAppLink(WHATSAPP_DEFAULT_MESSAGE);
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 text-sm font-medium text-cocoa-700 transition-colors hover:text-brand-700"
    >
      <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
      Chat with us on WhatsApp
    </a>
  );
}

/** Small mobile-only floating button. Hidden when not configured. */
export function WhatsAppFloatingButton() {
  const pathname = usePathname();
  const { itemCount, isClient, isOpen } = useCart();
  const href = getWhatsAppLink(WHATSAPP_DEFAULT_MESSAGE);
  if (!href) return null;

  const hasBottomBar =
    isClient &&
    itemCount > 0 &&
    !isOpen &&
    !pathname.startsWith("/checkout") &&
    !pathname.startsWith("/dashboard");

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat with us on WhatsApp"
      className={cn(
        "fixed right-4 z-40 grid h-12 w-12 place-items-center rounded-full bg-[#25D366] text-white shadow-float transition-all hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-2 sm:hidden",
        hasBottomBar ? "bottom-20" : "bottom-4",
      )}
    >
      <WhatsAppIcon className="h-6 w-6" />
    </a>
  );
}
