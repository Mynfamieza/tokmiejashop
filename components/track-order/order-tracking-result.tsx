import { OrderStatusBadge } from "@/components/dashboard/order-status-badge";
import { CheckIcon } from "@/components/icons";
import { paymentMethodLabel, paymentStatusLabel } from "@/lib/delivery";
import {
  ORDER_FLOW,
  ORDER_STATUS_LABELS,
  formatOrderDate,
} from "@/lib/order-status";
import type { TrackedOrder } from "@/lib/order-tracking";
import { cn, formatPrice } from "@/lib/utils";

export function OrderTrackingResult({ order }: { order: TrackedOrder }) {
  return (
    <div className="flex flex-col gap-6">
      <section className="rounded-[2rem] border border-cocoa-900/6 bg-white p-6 shadow-card">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cocoa-500">
              Order number
            </p>
            <p className="mt-1 font-display text-2xl font-bold text-brand-700">
              {order.orderNumber}
            </p>
          </div>
          <OrderStatusBadge status={order.status} />
        </div>
        <p className="mt-2 text-sm text-cocoa-500">
          Placed {formatOrderDate(order.createdAt)}
        </p>
      </section>

      <StatusTimeline status={order.status} />

      {order.courier || order.trackingNumber ? (
        <section className="rounded-[2rem] border border-cocoa-900/6 bg-white p-6 shadow-card">
          <h2 className="font-display text-xl font-semibold text-cocoa-900">
            Courier
          </h2>
          <dl className="mt-4 flex flex-col gap-3 text-sm">
            {order.courier ? (
              <DetailRow label="Courier" value={order.courier} />
            ) : null}
            {order.trackingNumber ? (
              <DetailRow
                label="Tracking number"
                value={order.trackingNumber}
              />
            ) : null}
          </dl>
        </section>
      ) : null}

      <section className="overflow-hidden rounded-[2rem] border border-cocoa-900/6 bg-white shadow-card">
        <h2 className="border-b border-cocoa-900/8 px-6 py-4 font-display text-xl font-semibold text-cocoa-900">
          Items
        </h2>
        <ul className="divide-y divide-cocoa-900/8">
          {order.items.length === 0 ? (
            <li className="px-6 py-6 text-sm text-cocoa-500">
              No items recorded for this order.
            </li>
          ) : (
            order.items.map((item, index) => (
              <li
                key={`${item.name}-${index}`}
                className="flex items-center justify-between gap-4 px-6 py-4"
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
            ))
          )}
        </ul>
      </section>

      <div className="grid gap-6 sm:grid-cols-2">
        <section className="rounded-[2rem] border border-cocoa-900/6 bg-white p-6 shadow-card">
          <h2 className="font-display text-xl font-semibold text-cocoa-900">
            Payment
          </h2>
          <dl className="mt-4 flex flex-col gap-3 text-sm">
            <DetailRow
              label="Method"
              value={paymentMethodLabel(order.paymentMethod)}
            />
            <DetailRow
              label="Status"
              value={paymentStatusLabel(order.paymentStatus)}
            />
          </dl>
        </section>

        <section className="rounded-[2rem] border border-cocoa-900/6 bg-white p-6 shadow-card">
          <h2 className="font-display text-xl font-semibold text-cocoa-900">
            Total
          </h2>
          <dl className="mt-4 flex flex-col gap-2 text-sm">
            <div className="flex items-center justify-between">
              <dt className="text-cocoa-500">Subtotal</dt>
              <dd className="font-semibold text-cocoa-900">
                {formatPrice(order.subtotal)}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-cocoa-500">Delivery</dt>
              <dd className="font-semibold text-cocoa-900">
                {order.deliveryFee === 0
                  ? "FREE"
                  : formatPrice(order.deliveryFee)}
              </dd>
            </div>
            <div className="mt-2 flex items-center justify-between border-t border-cocoa-900/8 pt-3">
              <dt className="font-display text-base font-semibold text-cocoa-900">
                Total
              </dt>
              <dd className="font-display text-xl font-bold text-brand-700">
                {formatPrice(order.total)}
              </dd>
            </div>
          </dl>
        </section>
      </div>
    </div>
  );
}

function StatusTimeline({ status }: { status: string }) {
  if (status === "cancelled") {
    return (
      <section className="rounded-[2rem] border border-cocoa-900/6 bg-white p-6 shadow-card">
        <h2 className="font-display text-xl font-semibold text-cocoa-900">
          Order status
        </h2>
        <p className="mt-2 text-sm text-cocoa-600">
          This order was cancelled. If you have any questions, please contact
          us.
        </p>
      </section>
    );
  }

  const currentIndex = ORDER_FLOW.indexOf(
    status as (typeof ORDER_FLOW)[number],
  );

  return (
    <section className="rounded-[2rem] border border-cocoa-900/6 bg-white p-6 shadow-card">
      <h2 className="font-display text-xl font-semibold text-cocoa-900">
        Order status
      </h2>

      <ol className="mt-5 flex flex-col">
        {ORDER_FLOW.map((step, index) => {
          const done = currentIndex > index;
          const current = currentIndex === index;
          const last = index === ORDER_FLOW.length - 1;

          return (
            <li key={step} className="flex gap-3.5">
              <div className="flex flex-col items-center">
                <span
                  className={cn(
                    "grid h-7 w-7 shrink-0 place-items-center rounded-full",
                    done
                      ? "bg-brand-700 text-cream-50"
                      : current
                        ? "bg-mango-300 text-cocoa-900 ring-4 ring-peach-100"
                        : "bg-peach-100 text-cocoa-400",
                  )}
                >
                  {done ? (
                    <CheckIcon className="h-3.5 w-3.5" strokeWidth={2.5} />
                  ) : (
                    <span className="h-2 w-2 rounded-full bg-current" />
                  )}
                </span>
                {!last ? (
                  <span
                    aria-hidden
                    className={cn(
                      "my-1 w-0.5 flex-1 rounded-full",
                      done ? "bg-brand-700/40" : "bg-cocoa-900/10",
                    )}
                  />
                ) : null}
              </div>

              <span
                className={cn(
                  "pt-1 text-sm",
                  last ? "pb-0" : "pb-5",
                  current
                    ? "font-bold text-cocoa-900"
                    : done
                      ? "font-medium text-cocoa-700"
                      : "text-cocoa-400",
                )}
              >
                {ORDER_STATUS_LABELS[step]}
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-wide text-cocoa-400">
        {label}
      </dt>
      <dd className="mt-0.5 font-medium text-cocoa-900">{value}</dd>
    </div>
  );
}
