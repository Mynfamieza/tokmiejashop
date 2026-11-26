"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ChiliBotanicalAccent,
  LeafSprigAccent,
} from "@/components/botanical-accents";
import { ProductImagePlaceholder } from "@/components/product-image-placeholder";
import { cn } from "@/lib/utils";

const THUMB_LABELS = [
  "Main photo",
  "Inside / contents photo",
  "Texture / serving photo",
];

/**
 * Product photo gallery: floating portrait stage plus clickable thumbnails
 * for the extra gallery photos (inside/contents, texture/serving) when provided.
 */
export function ProductGallery({
  images,
  alt,
  watermark = "TokMieja",
}: {
  images: string[];
  alt: string;
  watermark?: string;
}) {
  const [selected, setSelected] = useState(0);
  const current = images[selected];

  return (
    <div className="flex flex-col gap-3.5">
      <div className="relative isolate flex aspect-square items-center justify-center overflow-hidden rounded-[2rem] border border-cocoa-900/6 bg-peach-100 p-5 shadow-card sm:p-8">
        <ChiliBotanicalAccent className="pointer-events-none absolute -right-8 -top-8 h-48 w-48 text-brand-700 opacity-[0.09]" />
        <LeafSprigAccent className="pointer-events-none absolute -bottom-8 -left-8 h-48 w-48 text-brand-700 opacity-[0.08]" />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center font-display text-6xl font-extrabold tracking-tight text-brand-700/[0.06] sm:text-7xl"
        >
          {watermark}
        </span>

        <div className="relative z-10 h-full w-full overflow-hidden rounded-[1.5rem] border-4 border-white bg-cream-50 shadow-float">
          {current ? (
            <Image
              key={current}
              src={current}
              alt={alt}
              fill
              priority={selected === 0}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          ) : (
            <ProductImagePlaceholder />
          )}
        </div>
      </div>

      {images.length > 1 ? (
        <div
          className="flex flex-wrap gap-3"
          role="group"
          aria-label="Product photos"
        >
          {images.map((url, index) => (
            <button
              key={url}
              type="button"
              onClick={() => setSelected(index)}
              aria-pressed={selected === index}
              aria-label={`Show ${THUMB_LABELS[index] ?? `photo ${index + 1}`}`}
              className={cn(
                "relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 bg-white transition-all duration-200",
                selected === index
                  ? "border-brand-700 shadow-soft ring-4 ring-brand-700/15"
                  : "border-white opacity-80 shadow-soft hover:opacity-100",
              )}
            >
              <Image
                src={url}
                alt=""
                fill
                sizes="80px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
