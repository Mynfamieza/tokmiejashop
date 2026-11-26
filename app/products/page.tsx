import type { Metadata } from "next";
import Link from "next/link";
import { LeafSprigAccent } from "@/components/botanical-accents";
import { CategoryNav } from "@/components/category-nav";
import { DataError } from "@/components/data-error";
import { EmptyState } from "@/components/empty-state";
import { PreviewNotice } from "@/components/preview-notice";
import { ProductCard } from "@/components/product-card";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getActiveCategories, getActiveProducts } from "@/lib/catalog";
import { FREE_DELIVERY_MIN_QUANTITY } from "@/lib/delivery";
import {
  getStorefrontCategoriesWithProducts,
  getStorefrontProducts,
} from "@/lib/storefront";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Browse all sambal and everyday food available from TokMieja.",
  alternates: { canonical: "/products" },
  openGraph: {
    title: "Shop",
    description:
      "Browse all sambal and everyday food available from TokMieja.",
    url: "/products",
  },
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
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
  const selected = category?.trim() || null;
  const visibleProducts = selected
    ? products.filter((product) => product.category === selected)
    : products;
  const selectedLabel =
    categories.find((item) => item.slug === selected)?.name ?? null;
  const usingPreview =
    productsResult.usingPreview || categoriesResult.usingPreview;
  const error = productsResult.error ?? categoriesResult.error;

  return (
    <div className="flex min-h-full flex-col">
      <SiteHeader />

      <main className="container-page flex-1 py-6 sm:py-10">
        <header className="relative overflow-hidden rounded-[2rem] border border-cocoa-900/6 bg-peach-100 px-6 py-7 shadow-soft sm:px-9 sm:py-9">
          <LeafSprigAccent className="pointer-events-none absolute -bottom-10 -right-6 h-44 w-44 text-brand-700 opacity-[0.09]" />
          <div className="relative flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-1.5">
              <p className="inline-flex w-fit items-center rounded-full bg-mango-300 px-3 py-1 text-[0.6875rem] font-bold uppercase tracking-[0.18em] text-cocoa-900">
                TokMieja Shop
              </p>
              <h1 className="mt-1 font-display text-3xl font-semibold text-cocoa-900 sm:text-4xl">
                {selectedLabel ?? "All products"}
              </h1>
              <p className="text-sm text-cocoa-600">
                {visibleProducts.length}{" "}
                {visibleProducts.length === 1 ? "product" : "products"}
                {selectedLabel ? ` in ${selectedLabel}` : " ready to order"}
              </p>
            </div>

            <span className="inline-flex w-fit items-center rounded-full bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-brand-700 ring-1 ring-inset ring-cocoa-900/6">
              Free delivery for {FREE_DELIVERY_MIN_QUANTITY}+ jars
            </span>
          </div>
        </header>

        {usingPreview || error ? (
          <div className="mt-6 flex flex-col gap-3">
            {usingPreview ? <PreviewNotice /> : null}
            {error ? <DataError message={error} /> : null}
          </div>
        ) : null}

        <div className="mt-6">
          <CategoryNav categories={categories} active={selected} />
        </div>

        <div className="mt-7">
          {visibleProducts.length ? (
            <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
              {visibleProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  categories={categories}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No products found"
              description={
                selected
                  ? "Try another category or view all products."
                  : "Products will appear here once they are available."
              }
              action={
                selected ? (
                  <Link
                    href="/products"
                    className="mt-1 rounded-full bg-brand-700 px-5 py-2.5 text-sm font-semibold text-cream-50 shadow-button transition hover:bg-brand-800"
                  >
                    View all products
                  </Link>
                ) : null
              }
            />
          )}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
