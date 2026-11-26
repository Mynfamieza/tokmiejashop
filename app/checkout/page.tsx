import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { CheckoutFlow } from "./checkout-flow";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Selesaikan pesanan TokMieja anda.",
};

export default function CheckoutPage() {
  return (
    <div className="flex min-h-full flex-col">
      <SiteHeader />

      <main className="container-page flex-1 py-6 sm:py-10">
        <header className="mb-7 rounded-[2rem] border border-cocoa-900/6 bg-peach-100/80 px-6 py-6 shadow-soft sm:px-8 sm:py-7">
          <p className="inline-flex rounded-full bg-mango-300 px-3 py-1 text-[0.6875rem] font-bold uppercase tracking-[0.18em] text-cocoa-900">
            Checkout
          </p>
          <h1 className="mt-2.5 font-display text-2xl font-semibold text-cocoa-900 sm:text-3xl">
            Complete your order
          </h1>
          <p className="mt-1 max-w-xl text-sm text-cocoa-600">
            Enter your delivery details, review your order, then confirm.
          </p>
        </header>

        <CheckoutFlow />
      </main>

      <SiteFooter />
    </div>
  );
}
