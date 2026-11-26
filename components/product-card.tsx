import Image from "next/image";
import Link from "next/link";
import {
  ChiliBotanicalAccent,
  LeafSprigAccent,
} from "@/components/botanical-accents";
import { AddToCart } from "@/components/cart/add-to-cart";
import { QuickAddButton } from "@/components/cart/quick-add-button";
import { ArrowRightIcon } from "@/components/icons";
import { ProductImagePlaceholder } from "@/components/product-image-placeholder";
import { Badge } from "@/components/ui/badge";
import type { Category, Product } from "@/lib/types";
import { categoryLabel, formatPrice } from "@/lib/utils";

export type ProductCardProps = {
  product: Product;
  categories?: Pick<Category, "slug" | "name">[];
  variant?: "default" | "feature";
};

export function ProductCard({
  product,
  categories = [],
  variant = "default",
}: ProductCardProps) {
  if (variant === "feature") {
    return <FeatureCard product={product} categories={categories} />;
  }

  return <DefaultCard product={product} categories={categories} />;
}

function DefaultCard({
  product,
  categories = [],
}: Omit<ProductCardProps, "variant">) {
  const label = categoryLabel(product.category, categories);
  const href = `/products/${product.slug}`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.65rem] border border-cocoa-900/6 bg-white p-2.5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card sm:p-3">
      <Link
        href={href}
        aria-label={`View ${product.name}`}
        className="relative block aspect-square overflow-hidden rounded-[1.25rem] bg-peach-100 p-3 sm:p-4"
      >
        {/* Subtle background watermark behind floating image */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center font-display text-3xl font-extrabold uppercase tracking-tight text-brand-700/[0.06] sm:text-4xl"
        >
          {label}
        </span>

        <div className="relative h-full w-full overflow-hidden rounded-2xl shadow-[0_14px_28px_-14px_rgba(94,15,26,0.28)] transition duration-500 group-hover:-translate-y-0.5 group-hover:scale-[1.02]">
          <ProductMedia
            product={product}
            sizes="(min-width: 1024px) 22vw, (min-width: 640px) 30vw, 45vw"
          />
        </div>

        {product.featured ? (
          <span className="absolute left-3 top-3 rounded-full bg-mango-300 px-2.5 py-0.5 text-[0.625rem] font-bold uppercase tracking-wider text-cocoa-900 shadow-soft">
            Favourite
          </span>
        ) : null}
      </Link>

      <div className="flex flex-1 flex-col px-1.5 pb-1.5 pt-3.5 sm:px-2">
        <span className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-brand-700/75">
          {label}
        </span>
        <h3 className="mt-1 font-display text-base font-semibold leading-snug text-cocoa-900 sm:text-[1.05rem]">
          <Link href={href} className="transition-colors hover:text-brand-700">
            {product.name}
          </Link>
        </h3>

        <div className="mt-auto flex items-center justify-between gap-2 pt-3.5">
          <span className="font-display text-base font-semibold text-cocoa-900 sm:text-lg">
            {formatPrice(product.price)}
          </span>
          <QuickAddButton product={product} />
        </div>
      </div>
    </article>
  );
}

function FeatureCard({
  product,
  categories = [],
}: Omit<ProductCardProps, "variant">) {
  const label = categoryLabel(product.category, categories);
  const href = `/products/${product.slug}`;

  return (
    <article className="group grid overflow-hidden rounded-[2rem] border border-cocoa-900/6 bg-white shadow-card md:grid-cols-[1fr_1.08fr]">
      {/* Floating product stage */}
      <Link
        href={href}
        aria-label={`View ${product.name}`}
        className="relative isolate flex aspect-square items-center justify-center overflow-hidden bg-peach-100 p-6 sm:p-10 md:aspect-auto md:min-h-[28rem]"
      >
        <ChiliBotanicalAccent className="absolute -right-8 -top-8 h-48 w-48 text-brand-700 opacity-[0.09]" />
        <LeafSprigAccent className="absolute -bottom-8 -left-8 h-48 w-48 text-brand-700 opacity-[0.08]" />

        {/* Oversized low-opacity background wordmark */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center font-display text-[clamp(3.75rem,11vw,6.5rem)] font-extrabold leading-none tracking-tight text-brand-700/[0.06]"
        >
          TokMieja
        </span>

        <span className="absolute left-5 top-5 z-10 inline-flex items-center gap-1.5 rounded-full bg-mango-300 px-3.5 py-1.5 text-xs font-bold text-cocoa-900 shadow-soft">
          Bestseller · {label}
        </span>

        <div className="relative z-10 aspect-square w-full max-w-[21rem] overflow-hidden rounded-[1.75rem] border-4 border-white bg-cream-50 shadow-float transition duration-500 group-hover:-translate-y-1.5">
          <ProductMedia
            product={product}
            sizes="(min-width: 768px) 42vw, 90vw"
          />
        </div>
      </Link>

      {/* Editorial details & interactive pack selector */}
      <div className="relative z-10 flex flex-col justify-center gap-4 bg-white p-6 sm:p-9 lg:p-11">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="brand">{label}</Badge>
          <Badge variant="neutral">Small-batch crunch</Badge>
        </div>

        <div>
          <h2 className="font-display text-2xl font-semibold leading-tight text-cocoa-900 sm:text-3xl lg:text-[2.15rem]">
            <Link
              href={href}
              className="transition-colors hover:text-brand-700"
            >
              {product.name}
            </Link>
          </h2>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-display text-2xl font-bold text-brand-700 sm:text-3xl">
              {formatPrice(product.price)}
            </span>
            <span className="text-xs font-medium text-cocoa-500">per jar</span>
          </div>
        </div>

        {product.description ? (
          <p className="max-w-md text-sm leading-relaxed text-cocoa-600 sm:text-base">
            {product.description}
          </p>
        ) : null}

        <div className="mt-1">
          <AddToCart product={product} compact />
        </div>

        <div className="pt-1">
          <Link
            href={href}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-800"
          >
            View full product details
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}

function ProductMedia({
  product,
  sizes,
}: {
  product: Product;
  sizes: string;
}) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-peach-100">
      {product.image_url ? (
        <Image
          src={product.image_url}
          alt={product.name}
          fill
          sizes={sizes}
          className="object-cover transition duration-500 group-hover:scale-[1.04]"
        />
      ) : (
        <ProductImagePlaceholder />
      )}
    </div>
  );
}
