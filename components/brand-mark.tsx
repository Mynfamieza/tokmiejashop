import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Boutique text-based brand treatment for TokMieja.com.
 * Swap the monogram tile for the official TokMieja logo asset when available.
 */
export function BrandMark({
  inverted = false,
  className,
}: {
  inverted?: boolean;
  className?: string;
}) {
  return (
    <Link
      href="/"
      aria-label="TokMieja Shop - halaman utama"
      className={cn("group flex items-center gap-2.5", className)}
    >
      <span className="relative grid h-10 w-10 place-items-center rounded-2xl bg-brand-700 font-display text-base font-extrabold text-cream-50 shadow-button transition duration-300 group-hover:-rotate-3 sm:h-11 sm:w-11 sm:text-lg">
        TM
        <span
          aria-hidden="true"
          className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-cream-50 bg-mango-300"
        />
      </span>
      <span className="leading-none">
        <span
          className={cn(
            "block font-display text-lg font-bold tracking-tight",
            inverted ? "text-cream-50" : "text-cocoa-900",
          )}
        >
          TokMieja
        </span>
        <span
          className={cn(
            "mt-0.5 block text-[0.6rem] font-bold uppercase tracking-[0.28em]",
            inverted ? "text-mango-300" : "text-brand-700",
          )}
        >
          Shop
        </span>
      </span>
    </Link>
  );
}
