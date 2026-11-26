import Link from "next/link";
import { AddToCart } from "@/components/cart/add-to-cart";
import { CheckIcon } from "@/components/icons";
import { ProductGallery } from "@/components/product-gallery";
import { Badge } from "@/components/ui/badge";
import {
  COD_DELIVERY_FEE,
  DELIVERY_FEE,
  FREE_DELIVERY_MIN_QUANTITY,
} from "@/lib/delivery";
import type { Category, Product } from "@/lib/types";
import { categoryLabel, formatPrice } from "@/lib/utils";

export function ProductDetail({
  product,
  categories,
}: {
  product: Product;
  categories: Pick<Category, "slug" | "name">[];
}) {
  const label = categoryLabel(product.category, categories);

  return (
    <div>
      <nav aria-label="Breadcrumb" className="text-sm text-cocoa-500">
        <ol className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 shadow-soft ring-1 ring-inset ring-cocoa-900/6">
          <li>
            <Link
              href="/products"
              className="font-medium transition-colors hover:text-brand-700"
            >
              Shop
            </Link>
          </li>
          <li aria-hidden className="text-cocoa-300">
            /
          </li>
          <li className="font-semibold text-brand-700">{label}</li>
        </ol>
      </nav>

      <div className="mt-6 grid gap-7 lg:grid-cols-2 lg:items-start lg:gap-10">
        <ProductGallery
          images={[
            product.image_url,
            product.image_url_2,
            product.image_url_3,
          ].filter((url): url is string => Boolean(url))}
          alt={product.name}
          watermark={label}
        />

        <div className="relative z-10 flex flex-col gap-5 rounded-[2rem] border border-cocoa-900/6 bg-white p-6 shadow-card sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="brand">{label}</Badge>
            {product.featured ? (
              <Badge variant="accent">Bestseller</Badge>
            ) : null}
          </div>

          <div>
            <h1 className="font-display text-2xl font-semibold leading-tight text-cocoa-900 sm:text-3xl lg:text-4xl">
              {product.name}
            </h1>

            <div className="mt-3 flex items-baseline gap-2">
              <span className="font-display text-3xl font-bold text-brand-700">
                {formatPrice(product.price)}
              </span>
              <span className="text-xs font-medium text-cocoa-500">
                per jar
              </span>
            </div>
          </div>

          {product.description ? (
            <p className="max-w-prose text-sm leading-relaxed text-cocoa-600 sm:text-base">
              {product.description}
            </p>
          ) : null}

          <div className="h-px bg-cocoa-900/8" />

          <AddToCart product={product} />

          <div className="rounded-2xl bg-peach-100/75 p-4 ring-1 ring-inset ring-cocoa-900/6">
            <p className="flex items-start gap-2 text-xs font-semibold text-cocoa-900">
              <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-700" />
              <span>
                Delivery RM{DELIVERY_FEE.toFixed(2)} (Pay Now) or RM
                {COD_DELIVERY_FEE.toFixed(2)} (COD) · FREE for{" "}
                {FREE_DELIVERY_MIN_QUANTITY}+ jars
              </span>
            </p>
            <p className="mt-1.5 pl-5.5 text-xs text-cocoa-600">
              Delivery and payment options (DuitNow QR &amp; Kulim COD) are
              available at checkout.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
