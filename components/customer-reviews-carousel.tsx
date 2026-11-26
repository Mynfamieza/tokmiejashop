"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ArrowRightIcon, CheckIcon } from "@/components/icons";
import { ReviewScreenshotDialog } from "@/components/review-screenshot-dialog";
import type { CustomerReview } from "@/lib/customer-reviews";

export function CustomerReviewsCarousel({
  reviews,
}: {
  reviews: CustomerReview[];
}) {
  const railRef = useRef<HTMLDivElement>(null);
  const railId = useId();
  const [position, setPosition] = useState({ first: 0, visible: 1 });

  const updatePosition = useCallback(() => {
    const rail = railRef.current;
    const card = rail?.firstElementChild;
    if (!rail || !card) return;
    const gap = parseFloat(getComputedStyle(rail).columnGap) || 0;
    const step = card.getBoundingClientRect().width + gap;
    if (step <= 0) return;
    const visible = Math.max(1, Math.round((rail.clientWidth + gap) / step));
    const first = Math.max(
      0,
      Math.min(Math.round(rail.scrollLeft / step), reviews.length - visible),
    );
    setPosition((current) =>
      current.first === first && current.visible === visible
        ? current
        : { first, visible },
    );
  }, [reviews.length]);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const observer = new ResizeObserver(updatePosition);
    observer.observe(rail);
    return () => observer.disconnect();
  }, [updatePosition]);

  function move(direction: -1 | 1) {
    const rail = railRef.current;
    const card = rail?.firstElementChild;
    if (!rail || !card) return;
    const gap = parseFloat(getComputedStyle(rail).columnGap) || 0;
    const step = card.getBoundingClientRect().width + gap;
    const target = Math.max(
      0,
      Math.min(position.first + direction, reviews.length - position.visible),
    );
    rail.scrollTo({
      left: target * step,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }

  return (
    <div
      className="mt-6"
      role="region"
      aria-roledescription="carousel"
      aria-label="Shopee customer reviews"
    >
      <div
        ref={railRef}
        id={railId}
        onScroll={updatePosition}
        className="-mx-1 grid auto-cols-[100%] grid-flow-col gap-3.5 overflow-x-auto overscroll-x-contain scroll-smooth snap-x snap-mandatory p-1 [scrollbar-width:none] motion-reduce:scroll-auto sm:gap-4 md:auto-cols-[calc((100%_-_2rem)/3)] [&::-webkit-scrollbar]:hidden"
      >
        {reviews.map((review, index) => (
          <article
            key={review.id}
            aria-label={`Review ${index + 1} of ${reviews.length}`}
            className="flex min-h-56 min-w-0 snap-start flex-col rounded-[1.5rem] border border-cocoa-900/6 bg-white p-5 shadow-soft transition duration-200 hover:-translate-y-0.5 hover:shadow-card lg:p-6"
          >
            <div className="flex items-center justify-between gap-2">
              <div
                role="img"
                aria-label={`${review.rating} out of 5 stars`}
                className="flex gap-0.5 text-mango-500"
              >
                {Array.from({ length: 5 }, (_, star) => (
                  <svg
                    key={star}
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className={`h-4 w-4 ${star < review.rating ? "fill-current" : "fill-none stroke-current"}`}
                    strokeWidth={1.5}
                  >
                    <path d="m12 3 2.8 5.7 6.3.9-4.55 4.43L17.63 21 12 18l-5.63 3 1.08-6.97L2.9 9.6l6.3-.9L12 3Z" />
                  </svg>
                ))}
              </div>

              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[0.625rem] font-bold text-emerald-800">
                <CheckIcon className="h-3 w-3" strokeWidth={2.5} />
                Verified
              </span>
            </div>

            <blockquote
              lang="ms"
              className="my-4 flex-1 font-display text-base leading-relaxed text-cocoa-900"
            >
              <p>&ldquo;{review.comment}&rdquo;</p>
            </blockquote>

            <div className="flex items-center gap-2.5 border-t border-cocoa-900/8 pt-3.5">
              <span
                aria-hidden="true"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-peach-100 font-display text-xs font-bold text-brand-700"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-cocoa-900">
                  {review.customer}
                </p>
                <p className="mt-0.5 text-[0.6875rem] text-cocoa-500">
                  {review.source} customer review
                </p>
              </div>
            </div>

            <ReviewScreenshotDialog
              customer={review.customer}
              screenshot={review.screenshot}
            />
          </article>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <p
          aria-live="polite"
          aria-atomic="true"
          className="rounded-full bg-white/75 px-3 py-1 text-xs font-medium text-cocoa-600"
        >
          Reviews {position.first + 1}–
          {Math.min(position.first + position.visible, reviews.length)} of{" "}
          {reviews.length}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous reviews"
            aria-controls={railId}
            disabled={position.first === 0}
            onClick={() => move(-1)}
            className="grid h-11 w-11 place-items-center rounded-full border border-cocoa-900/10 bg-white text-brand-700 shadow-soft transition-all hover:border-brand-700/30 hover:bg-brand-700 hover:text-cream-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 disabled:cursor-not-allowed disabled:opacity-35 sm:h-10 sm:w-10"
          >
            <ArrowRightIcon className="h-4 w-4 rotate-180" />
          </button>
          <button
            type="button"
            aria-label="Next reviews"
            aria-controls={railId}
            disabled={position.first + position.visible >= reviews.length}
            onClick={() => move(1)}
            className="grid h-11 w-11 place-items-center rounded-full border border-cocoa-900/10 bg-white text-brand-700 shadow-soft transition-all hover:border-brand-700/30 hover:bg-brand-700 hover:text-cream-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 disabled:cursor-not-allowed disabled:opacity-35 sm:h-10 sm:w-10"
          >
            <ArrowRightIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
