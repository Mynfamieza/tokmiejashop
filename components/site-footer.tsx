import Link from "next/link";
import { LeafSprigAccent } from "@/components/botanical-accents";
import { BrandMark } from "@/components/brand-mark";
import { MobileCartBar } from "@/components/cart/mobile-cart-bar";
import {
  WhatsAppFloatingButton,
  WhatsAppFooterLink,
} from "@/components/whatsapp-cta";
import { navItems, siteConfig } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 pb-24 sm:mt-24 sm:pb-8">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[2rem] border border-cocoa-900/6 bg-peach-100/75 px-6 py-10 shadow-soft sm:px-10 sm:py-12">
          <LeafSprigAccent className="pointer-events-none absolute -bottom-10 -right-8 h-52 w-52 text-brand-700 opacity-[0.08]" />

          <div className="relative flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex max-w-xs flex-col gap-3">
              <BrandMark />
              <p className="text-sm leading-relaxed text-cocoa-500">
                {siteConfig.description}
              </p>
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-brand-700 ring-1 ring-inset ring-cocoa-900/6">
                Handcrafted in Kulim, Kedah
              </span>
            </div>

            <nav
              className="flex flex-wrap gap-x-6 gap-y-3 sm:max-w-md sm:justify-end"
              aria-label="Footer links"
            >
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-cocoa-700 transition-colors hover:text-brand-700"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/track-order"
                className="text-sm font-medium text-cocoa-700 transition-colors hover:text-brand-700"
              >
                Track order
              </Link>
              <Link
                href="/privacy"
                className="text-sm font-medium text-cocoa-700 transition-colors hover:text-brand-700"
              >
                Privacy Notice
              </Link>
              <WhatsAppFooterLink />
              <Link
                href="/login"
                className="text-sm font-medium text-cocoa-500 transition-colors hover:text-brand-700"
              >
                Owner login
              </Link>
            </nav>
          </div>

          <div className="relative mt-8 flex flex-col gap-2 border-t border-cocoa-900/8 pt-5 text-xs text-cocoa-500 sm:flex-row sm:items-center sm:justify-between">
            <span>
              &copy; {year} {siteConfig.brand}. All rights reserved.
            </span>
            <span>TokMieja.com · Small Jar. Big Crunch.</span>
          </div>
        </div>
      </div>

      <MobileCartBar />
      <WhatsAppFloatingButton />
    </footer>
  );
}
