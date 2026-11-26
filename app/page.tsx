import Link from "next/link";
import {
  ChiliBotanicalAccent,
  LeafSprigAccent,
} from "@/components/botanical-accents";
import { CategoryNav } from "@/components/category-nav";
import { CustomerReviews } from "@/components/customer-reviews";
import { DataError } from "@/components/data-error";
import { EmptyState } from "@/components/empty-state";
import { ArrowRightIcon, CheckIcon, SparkleIcon } from "@/components/icons";
import { PreviewNotice } from "@/components/preview-notice";
import { ProductCard } from "@/components/product-card";
import { ShopIntro } from "@/components/shop-intro";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getActiveCategories, getActiveProducts } from "@/lib/catalog";
import {
  COD_DELIVERY_FEE,
  DELIVERY_FEE,
  FREE_DELIVERY_MIN_QUANTITY,
} from "@/lib/delivery";
import {
  getStorefrontCategoriesWithProducts,
  getStorefrontProducts,
  pickFeaturedProduct,
} from "@/lib/storefront";

export const dynamic = "force-dynamic";

const CRAFT_PILLARS = [
  {
    eyebrow: "01 · Crunch",
    title: "Small-batch crispy perfection",
    body: "Prepared fresh in small batches so every spoonful of bilis and pucuk ubi stays light, fragrant, and irresistibly crunchy.",
  },
  {
    eyebrow: "02 · Everyday",
    title: "Ready for any meal",
    body: "Spoon over hot steamed rice, bubur, noodles, or bread — instant comfort flavour straight from the jar with zero cooking.",
  },
  {
    eyebrow: "03 · Delivery",
    title: `Free delivery from ${FREE_DELIVERY_MIN_QUANTITY} jars`,
    body: `RM${DELIVERY_FEE} standard postage nationwide, RM${COD_DELIVERY_FEE} COD around Kulim, and completely free delivery when you bundle ${FREE_DELIVERY_MIN_QUANTITY}+ jars.`,
  },
] as const;

export default async function HomePage() {
  const [productsResult, categoriesResult] = await Promise.all([
    getActiveProducts(),
    getActiveCategories(),
  ]);

  const products = getStorefrontProducts(
    productsResult.data,
    categoriesResult.data,
  );
  const categories = getStorefrontCategoriesWithProducts(
    categoriesResult.data,
    products,
  );
  const highlight = pickFeaturedProduct(products);
  const otherProducts = highlight
    ? products.filter((product) => product.id !== highlight.id).slice(0, 4)
    : products.slice(0, 4);
  const usingPreview =
    productsResult.usingPreview || categoriesResult.usingPreview;
  const error = productsResult.error ?? categoriesResult.error;

  return (
    <div className="flex min-h-full flex-col">
      <SiteHeader />

      <main className="flex-1">
        <ShopIntro highlight={highlight} />

        <div className="container-page flex flex-wrap items-center justify-between gap-3">
          <CategoryNav categories={categories} />
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-brand-700 shadow-soft ring-1 ring-inset ring-cocoa-900/8 transition hover:bg-peach-50 sm:text-sm"
          >
            Shop all products
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
        </div>

        {usingPreview || error ? (
          <div className="container-page mt-6 flex flex-col gap-3">
            {usingPreview ? <PreviewNotice /> : null}
            {error ? <DataError message={error} /> : null}
          </div>
        ) : null}

        <section
          aria-label="Featured product"
          className="container-page pt-7 sm:pt-9"
        >
          {highlight ? (
            <ProductCard
              variant="feature"
              product={highlight}
              categories={categories}
            />
          ) : (
            <EmptyState
              title="Nothing featured yet"
              description="Check the shop for everything that is currently available."
            />
          )}
        </section>

        {otherProducts.length > 0 ? (
          <section
            aria-labelledby="more-favourites-heading"
            className="container-page pt-12 sm:pt-16"
          >
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="inline-flex items-center gap-1.5 rounded-full bg-mango-300/65 px-3 py-1 text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-brand-700">
                  <SparkleIcon className="h-3 w-3" />
                  More from the kitchen
                </p>
                <h2
                  id="more-favourites-heading"
                  className="mt-2 font-display text-2xl font-semibold text-cocoa-900 sm:text-3xl"
                >
                  Pantry favourites
                </h2>
              </div>

              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-800"
              >
                View full menu
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
              {otherProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  categories={categories}
                />
              ))}
            </div>
          </section>
        ) : null}

        <CustomerReviews />

        {/* About / Craft story band — fulfills the /#about navigation link */}
        <section
          id="about"
          aria-labelledby="about-tokmieja-heading"
          className="container-page scroll-mt-24 pt-12 sm:pt-16"
        >
          <div className="relative isolate overflow-hidden rounded-[2rem] border border-cocoa-900/6 bg-white p-6 shadow-card sm:p-9 lg:p-11">
            <ChiliBotanicalAccent className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 text-brand-700 opacity-[0.07]" />
            <LeafSprigAccent className="pointer-events-none absolute -bottom-10 -left-10 h-48 w-48 text-brand-700 opacity-[0.06]" />

            <div className="relative flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-xl">
                <p className="inline-flex items-center gap-1.5 rounded-full bg-peach-100 px-3 py-1 text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-brand-700">
                  Our Kitchen Story
                </p>
                <h2
                  id="about-tokmieja-heading"
                  className="mt-3 text-balance font-display text-2xl font-extrabold leading-tight text-cocoa-900 sm:text-3xl"
                >
                  Good food, made for{" "}
                  <span className="text-brand-700">every day.</span>
                </h2>
              </div>

              <div className="inline-flex w-fit items-center gap-2 rounded-full bg-cream-50 px-3.5 py-2 text-xs font-semibold text-cocoa-700 ring-1 ring-inset ring-cocoa-900/8">
                <CheckIcon className="h-3.5 w-3.5 text-brand-700" />
                Packed fresh &amp; sealed with care
              </div>
            </div>

            <div className="relative mt-7 grid gap-4 sm:grid-cols-3">
              {CRAFT_PILLARS.map((pillar) => (
                <div
                  key={pillar.eyebrow}
                  className="flex flex-col gap-2 rounded-[1.5rem] bg-cream-50 p-5 ring-1 ring-inset ring-cocoa-900/6"
                >
                  <span className="text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-brand-700">
                    {pillar.eyebrow}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-cocoa-900">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-cocoa-600">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
