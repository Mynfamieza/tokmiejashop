import Image from "next/image";
import Link from "next/link";
import {
  ChiliBotanicalAccent,
  LeafSprigAccent,
} from "@/components/botanical-accents";
import { ArrowRightIcon } from "@/components/icons";
import { FREE_DELIVERY_MIN_QUANTITY } from "@/lib/delivery";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/utils";

export function ShopIntro({ highlight }: { highlight?: Product | null }) {
  const primaryHref = highlight
    ? `/products/${highlight.slug}`
    : "/products/sambal-garing-bilis-pucuk-ubi";
  const heroImage = highlight?.image_url || "/tokmieja-hero-bg.png";
  const heroImageAlt = highlight
    ? highlight.name
    : "TokMieja signature Malaysian sambal";
  const basePrice = highlight ? formatPrice(highlight.price) : "RM 13.00";

  return (
    <div className="container-page pt-4 pb-6 sm:pt-6 sm:pb-8 md:pt-8 md:pb-10">
      <section
        aria-labelledby="homepage-hero-heading"
        className="relative isolate overflow-hidden rounded-[2rem] border border-cocoa-900/6 bg-peach-100 px-5 py-7 shadow-card sm:px-8 sm:py-10 lg:px-12 lg:py-12"
      >
        {/* Soft warm glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-cream-50/80 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-8 h-72 w-72 rounded-full bg-mango-300/35 blur-3xl"
        />

        {/* Subtle botanical line-art accents */}
        <ChiliBotanicalAccent className="absolute -right-8 -top-8 h-52 w-52 text-brand-700 opacity-[0.08] sm:h-64 sm:w-64" />
        <LeafSprigAccent className="absolute -bottom-10 -left-10 h-52 w-52 text-brand-700 opacity-[0.07] sm:h-64 sm:w-64" />

        {/* Oversized faint background wordmark */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center font-display text-[clamp(4.5rem,16vw,10.5rem)] font-extrabold leading-none tracking-tight text-brand-700/[0.045]"
        >
          TokMieja
        </span>

        <div className="relative grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          {/* Copy & CTAs */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <h1
              id="homepage-hero-heading"
              className="text-balance font-display text-[clamp(2.25rem,8vw,3.75rem)] font-extrabold leading-[1.06] tracking-tight text-cocoa-900"
            >
              Small Jar.{" "}
              <span className="text-brand-700">Big Crunch.</span>
            </h1>

            <p className="mt-3.5 max-w-md text-sm leading-relaxed text-cocoa-600 sm:text-base">
              Crispy, fragrant sambal and home-baked Malaysian favourites crafted
              by <strong className="font-semibold text-cocoa-900">TokMieja</strong>{" "}
              for everyday rice bowls, porridge, and late-night cravings.
            </p>

            <div className="mt-6 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row">
              <Link
                href={primaryHref}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-brand-700 px-7 py-3 text-sm font-semibold text-cream-50 shadow-button transition hover:-translate-y-0.5 hover:bg-brand-800 active:scale-[0.98] sm:w-auto sm:text-base"
              >
                Buy Now
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link
                href="/products"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-cocoa-900/10 bg-white/90 px-6 py-3 text-sm font-semibold text-cocoa-900 shadow-soft transition hover:border-brand-700/30 hover:bg-white sm:w-auto"
              >
                Browse Menu
              </Link>
            </div>

            {/* Trust pills */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1.5 text-xs font-semibold text-cocoa-800 ring-1 ring-inset ring-cocoa-900/6">
                <span aria-hidden="true" className="text-mango-500">
                  ★★★★★
                </span>
                5.0 Shopee Rated
              </span>
              <span className="inline-flex items-center rounded-full bg-white/85 px-3 py-1.5 text-xs font-semibold text-cocoa-800 ring-1 ring-inset ring-cocoa-900/6">
                Free delivery {FREE_DELIVERY_MIN_QUANTITY}+ jars
              </span>
              <span className="inline-flex items-center rounded-full bg-white/85 px-3 py-1.5 text-xs font-semibold text-cocoa-800 ring-1 ring-inset ring-cocoa-900/6">
                Kulim COD &amp; Postage
              </span>
            </div>
          </div>

          {/* Floating visual showcase */}
          <div className="relative mx-auto flex w-full max-w-sm flex-col items-center pb-3 lg:max-w-none">
            <Link
              href={primaryHref}
              aria-label={`Explore ${highlight?.name ?? "TokMieja signature sambal"}`}
              className="group relative block w-full max-w-[22rem]"
            >
              {/* Soft breathing ground shadow beneath the floating card */}
              <div
                aria-hidden="true"
                className="animate-float-shadow pointer-events-none absolute -bottom-4 inset-x-7 h-7 rounded-full bg-brand-900/25 blur-xl"
              />

              <div className="animate-float-gentle relative overflow-hidden rounded-[2rem] border-4 border-white bg-cream-50 shadow-float">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-950 sm:aspect-[5/4]">
                  <Image
                    src={heroImage}
                    alt={heroImageAlt}
                    fill
                    sizes="(min-width: 1024px) 360px, 90vw"
                    loading="eager"
                    fetchPriority="high"
                    className="object-cover object-center transition duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-cocoa-950/55 via-cocoa-950/15 to-transparent"
                  />
                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 text-cream-50">
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-semibold sm:text-base">
                        {highlight?.name ?? "Sambal Garing Bilis Pucuk Ubi"}
                      </p>
                      <p className="text-[0.6875rem] text-cream-200">
                        Ready-to-eat crunch
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-mango-300 px-3 py-1 text-xs font-extrabold text-cocoa-900 shadow-soft">
                      {basePrice}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
