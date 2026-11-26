"use client";

import Link from "next/link";
import { OrderSummary } from "@/components/checkout/order-summary";
import { DuitNowPayment } from "@/components/checkout/duitnow-payment";
import { ArrowRightIcon, CheckIcon } from "@/components/icons";
import { buttonVariants } from "@/components/ui/button";
import { loadOrderConfirmation } from "@/lib/checkout";
import { paymentMethodLabel, paymentStatusLabel } from "@/lib/delivery";
import { useIsClient } from "@/lib/use-is-client";

export function OrderConfirmationView({
  orderNumber,
}: {
  orderNumber: string;
}) {
  const isClient = useIsClient();

  if (!isClient) {
    return <ConfirmationSkeleton />;
  }

  const order = loadOrderConfirmation(orderNumber);
  if (!order) {
    return <MissingConfirmation orderNumber={orderNumber} />;
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <div className="flex flex-col items-center gap-3 rounded-[2rem] border border-cocoa-900/6 bg-white px-6 py-8 text-center shadow-card">
        <span className="grid h-15 w-15 place-items-center rounded-full bg-peach-100 text-brand-700 ring-8 ring-peach-100/50">
          <CheckIcon className="h-7 w-7" strokeWidth={2.4} />
        </span>
        <h1 className="mt-1 font-display text-3xl font-semibold text-cocoa-900">
          Order confirmed
        </h1>
        <p className="text-sm text-cocoa-600 sm:text-base">
          Thank you{order.customerName ? `, ${order.customerName}` : ""}. We have
          received your order.
        </p>

        <div className="mt-2 inline-flex flex-col items-center gap-0.5 rounded-2xl bg-peach-100/80 px-6 py-3">
          <span className="text-[0.6875rem] font-bold uppercase tracking-[0.18em] text-cocoa-500">
            Order number
          </span>
          <span className="font-display text-xl font-bold text-brand-700">
            {order.orderNumber}
          </span>
        </div>
      </div>

      {order.paymentMethod === "pay_now" &&
      order.paymentStatus === "unpaid" &&
      order.status !== "cancelled" ? (
        <DuitNowPayment orderNumber={order.orderNumber} total={order.total} />
      ) : null}

      <OrderSummary
        title="Order details"
        items={order.items}
        subtotal={order.subtotal}
        deliveryFee={order.deliveryFee}
        total={order.total}
      />

      <section className="rounded-[2rem] border border-cocoa-900/6 bg-white p-6 shadow-card">
        <h2 className="font-display text-xl font-semibold text-cocoa-900">
          Delivery &amp; payment
        </h2>
        <dl className="mt-4 flex flex-col gap-3.5 text-sm">
          <ConfirmRow
            label="Delivery address"
            value={order.deliveryAddress || "—"}
          />
          {order.locationPin ? (
            <ConfirmRow label="Location pin" value={order.locationPin} />
          ) : null}
          <ConfirmRow
            label="Payment method"
            value={paymentMethodLabel(order.paymentMethod)}
          />
          <ConfirmRow
            label="Payment status"
            value={paymentStatusLabel(order.paymentStatus)}
          />
        </dl>
      </section>

      <p className="rounded-2xl bg-peach-100/60 px-5 py-4 text-sm leading-relaxed text-cocoa-600">
        {order.paymentMethod === "cod"
          ? "COD / Pay by Hand — please prepare payment when your order is handed over. We will contact you to confirm delivery."
          : "TokMieja checks payments manually. The status shown here was recorded when the order was placed."}
      </p>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Link href="/products" className={buttonVariants({ size: "lg" })}>
          Continue shopping
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
        <Link
          href="/"
          className={buttonVariants({ variant: "outline", size: "lg" })}
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}

function ConfirmRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-wide text-cocoa-400">
        {label}
      </dt>
      <dd className="mt-0.5 whitespace-pre-line font-medium text-cocoa-900">
        {value}
      </dd>
    </div>
  );
}

function ConfirmationSkeleton() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <div className="flex flex-col items-center gap-3 rounded-[2rem] bg-white p-8">
        <div className="h-14 w-14 animate-pulse rounded-full bg-peach-100" />
        <div className="h-8 w-56 animate-pulse rounded-full bg-peach-100" />
        <div className="h-4 w-72 animate-pulse rounded-full bg-peach-100" />
      </div>
      <div className="h-64 animate-pulse rounded-[2rem] bg-peach-100" />
    </div>
  );
}

function MissingConfirmation({ orderNumber }: { orderNumber: string }) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-4 rounded-[2rem] border border-cocoa-900/6 bg-white px-6 py-12 text-center shadow-card">
      <h1 className="font-display text-2xl font-semibold text-cocoa-900">
        Confirmation not available
      </h1>
      <p className="text-sm leading-relaxed text-cocoa-600">
        We could not find the details for order{" "}
        <span className="font-semibold text-cocoa-900">{orderNumber}</span> in
        this browser session. If you just placed the order, try opening the
        confirmation link from the same browser.
      </p>
      <Link
        href="/products"
        className={buttonVariants({ variant: "outline", size: "lg" })}
      >
        Back to shop
      </Link>
    </div>
  );
}
