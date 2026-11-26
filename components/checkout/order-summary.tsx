import type { OrderSummaryItem } from "@/lib/checkout";
import { FREE_DELIVERY_MIN_QUANTITY } from "@/lib/delivery";
import { cn, formatPrice } from "@/lib/utils";

export function OrderSummary({
  items,
  subtotal,
  deliveryFee,
  total,
  title = "Order summary",
  className,
}: {
  items: OrderSummaryItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  title?: string;
  className?: string;
}) {
  const jarCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const remaining = Math.max(0, FREE_DELIVERY_MIN_QUANTITY - jarCount);

  return (
    <section
      aria-label={title}
      className={cn(
        "rounded-[2rem] border border-cocoa-900/6 bg-white p-5 shadow-card sm:p-6",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-display text-xl font-semibold text-cocoa-900">
          {title}
        </h2>
        <span className="rounded-full bg-peach-100 px-2.5 py-0.5 text-xs font-bold text-brand-700">
          {jarCount} {jarCount === 1 ? "jar" : "jars"}
        </span>
      </div>

      <ul className="mt-4 divide-y divide-cocoa-900/8">
        {items.map((item, index) => (
          <li
            key={`${item.name}-${index}`}
            className="flex items-start justify-between gap-4 py-3"
          >
            <div className="min-w-0">
              <p className="text-sm font-semibold text-cocoa-900">
                {item.name}
              </p>
              <p className="mt-0.5 text-xs text-cocoa-500">
                {item.quantity} × {formatPrice(item.unitPrice)}
              </p>
            </div>
            <span className="shrink-0 text-sm font-bold text-cocoa-900">
              {formatPrice(item.subtotal)}
            </span>
          </li>
        ))}
      </ul>

      <dl className="mt-4 space-y-2.5 border-t border-cocoa-900/8 pt-4 text-sm">
        <div className="flex items-center justify-between">
          <dt className="text-cocoa-500">Subtotal</dt>
          <dd className="font-semibold text-cocoa-900">
            {formatPrice(subtotal)}
          </dd>
        </div>
        <div className="flex items-center justify-between">
          <dt className="text-cocoa-500">Delivery</dt>
          <dd className="font-semibold text-cocoa-900">
            {deliveryFee === 0 ? (
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                FREE
              </span>
            ) : (
              formatPrice(deliveryFee)
            )}
          </dd>
        </div>
        <div className="flex items-center justify-between border-t border-cocoa-900/8 pt-3">
          <dt className="font-display text-base font-semibold text-cocoa-900">
            Total
          </dt>
          <dd className="font-display text-2xl font-bold text-brand-700">
            {formatPrice(total)}
          </dd>
        </div>
      </dl>

      <div className="mt-4 rounded-2xl bg-peach-100/75 px-3.5 py-2.5 text-xs leading-relaxed text-cocoa-600">
        {deliveryFee === 0 ? (
          <span className="font-semibold text-emerald-800">
            Free delivery applied ({FREE_DELIVERY_MIN_QUANTITY}+ jars).
          </span>
        ) : (
          <span>
            Delivery RM6 (Pay Now) or RM2 (COD) · Add{" "}
            <strong className="font-semibold text-brand-700">
              {remaining} more
            </strong>{" "}
            for FREE delivery ({FREE_DELIVERY_MIN_QUANTITY}+ jars).
          </span>
        )}
      </div>
    </section>
  );
}
