import { LeafSprigAccent } from "@/components/botanical-accents";
import { CustomerReviewsCarousel } from "@/components/customer-reviews-carousel";
import { CUSTOMER_REVIEWS } from "@/lib/customer-reviews";

export function CustomerReviews() {
  if (CUSTOMER_REVIEWS.length === 0) return null;

  return (
    <section
      aria-labelledby="customer-reviews-heading"
      className="container-page pt-12 sm:pt-16"
    >
      <div className="relative overflow-hidden rounded-[2rem] border border-cocoa-900/6 bg-peach-100/85 p-5 shadow-card sm:p-8 lg:p-10">
        <LeafSprigAccent className="pointer-events-none absolute -right-10 -top-10 h-52 w-52 text-brand-700 opacity-[0.08]" />

        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-1.5 rounded-full bg-mango-300 px-3 py-1 text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-cocoa-900">
              Customer reviews
            </p>
            <h2
              id="customer-reviews-heading"
              className="mt-3 text-balance font-display text-2xl font-extrabold leading-tight text-cocoa-900 sm:text-3xl"
            >
              Tried, Tasted &amp;{" "}
              <span className="text-brand-700">Loved.</span>
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-cocoa-600 sm:text-sm">
              Real reviews from our verified Shopee customers.
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-2.5 rounded-full bg-white/90 px-4 py-2 shadow-soft ring-1 ring-inset ring-cocoa-900/6">
            <span aria-hidden="true" className="text-sm text-mango-500">
              ★★★★★
            </span>
            <span className="text-xs font-bold text-cocoa-900">
              5.0 / 5.0
            </span>
            <span className="text-xs text-cocoa-500">
              · {CUSTOMER_REVIEWS.length} featured
            </span>
          </div>
        </div>

        <div className="relative">
          <CustomerReviewsCarousel reviews={CUSTOMER_REVIEWS} />
        </div>
      </div>
    </section>
  );
}
