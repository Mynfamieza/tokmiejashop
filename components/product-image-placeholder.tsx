import {
  ChiliBotanicalAccent,
  LeafSprigAccent,
} from "@/components/botanical-accents";
import { cn } from "@/lib/utils";

/**
 * Boutique placeholder shown when a product has no image yet.
 * Pairs soft blush-peach warmth with faint botanical line art and the
 * TokMieja monogram seal so every card feels curated and complete.
 */
export function ProductImagePlaceholder({
  className,
}: {
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex h-full w-full flex-col items-center justify-center gap-3 overflow-hidden bg-peach-100 text-cocoa-500",
        className,
      )}
    >
      <ChiliBotanicalAccent className="absolute -right-6 -top-6 h-36 w-36 text-brand-700 opacity-[0.1]" />
      <LeafSprigAccent className="absolute -bottom-6 -left-6 h-36 w-36 text-brand-700 opacity-[0.09]" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute select-none font-display text-5xl font-extrabold tracking-tight text-brand-700/[0.06]"
      >
        TokMieja
      </span>

      <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-brand-700 font-display text-lg font-extrabold text-cream-50 shadow-float">
        TM
        <span
          aria-hidden="true"
          className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-peach-100 bg-mango-300"
        />
      </span>
      <span className="relative rounded-full bg-white/80 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-cocoa-600">
        Photo coming soon
      </span>
    </div>
  );
}
