"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { computeItemCount } from "@/lib/cart";
import { useCart } from "@/components/cart/cart-provider";
import { CustomerForm } from "@/components/checkout/customer-form";
import { OrderSummary } from "@/components/checkout/order-summary";
import { PaymentMethodSelect } from "@/components/checkout/payment-method-select";
import { ReviewOrder } from "@/components/checkout/review-order";
import { EmptyState } from "@/components/empty-state";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  calculateDeliveryFee,
  isKulimAddress,
  type PaymentMethod,
} from "@/lib/delivery";
import {
  cartItemsToSummaryItems,
  EMPTY_CUSTOMER_FORM,
  hasErrors,
  saveOrderConfirmation,
  validateCustomer,
  type CustomerFormErrors,
  type CustomerFormValues,
} from "@/lib/checkout";
import { useIsClient } from "@/lib/use-is-client";
import { cn } from "@/lib/utils";
import { createOrder } from "./actions";

type Step = "details" | "review";

export function CheckoutFlow() {
  const router = useRouter();
  const isClient = useIsClient();
  const { items, subtotal, clearCart } = useCart();

  const [step, setStep] = useState<Step>("details");
  const [values, setValues] = useState<CustomerFormValues>(EMPTY_CUSTOMER_FORM);
  const [errors, setErrors] = useState<CustomerFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("pay_now");
  const idempotencyKeyRef = useRef<string | null>(null);

  const summaryItems = cartItemsToSummaryItems(items);
  const totalItems = computeItemCount(items);

  // COD is Kulim-only. `paymentMethod` is the single source of truth for the
  // radio, the fee, the review and the submitted order. If the address is not
  // eligible for COD, `handleChange` resets the method to "pay_now".
  const codAvailable = isKulimAddress(values.address);

  // [TOKMIEJA CHECKOUT DEBUG] temporary diagnostics - remove after debugging.
  console.debug("[TOKMIEJA CHECKOUT DEBUG] calculateDeliveryFee arguments", {
    quantity: totalItems,
    paymentMethod,
  });

  const deliveryFee = calculateDeliveryFee(totalItems, paymentMethod);
  const total = subtotal + deliveryFee;

  // [TOKMIEJA CHECKOUT DEBUG] temporary diagnostics - remove after debugging.
  console.debug("[TOKMIEJA CHECKOUT DEBUG] checkout state", {
    address: values.address,
    codAvailable,
    paymentMethod,
    totalItems,
    deliveryFee,
  });

  function getKey(): string {
    if (!idempotencyKeyRef.current) {
      idempotencyKeyRef.current =
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : `key-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    }
    return idempotencyKeyRef.current;
  }

  function handleChange(field: keyof CustomerFormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    // If the address no longer qualifies for COD, drop back to Pay Now so the
    // method, the radio and the fee stay in sync.
    if (
      field === "address" &&
      paymentMethod === "cod" &&
      !isKulimAddress(value)
    ) {
      setPaymentMethod("pay_now");
    }
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function handleContinue() {
    const nextErrors = validateCustomer(values);
    setErrors(nextErrors);
    setSubmitError(null);
    if (hasErrors(nextErrors)) return;

    setStep("review");
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  async function handleConfirm() {
    if (submitting) return;

    setSubmitting(true);
    setSubmitError(null);

    try {
      const result = await createOrder({
        customer: values,
        items: items.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
        })),
        idempotencyKey: getKey(),
        paymentMethod,
        locationPin: values.locationPin,
      });

      if (!result.ok) {
        setSubmitError(result.message);
        return;
      }

      // Clear the cart only AFTER a successful order.
      saveOrderConfirmation(result.order);
      clearCart();

      router.push(
        `/order-confirmation/${encodeURIComponent(result.order.orderNumber)}`,
      );
    } catch {
      setSubmitError("Sorry, something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (!isClient) {
    return <CheckoutSkeleton />;
  }

  if (items.length === 0) {
    return (
      <EmptyState
        title="Your cart is empty"
        description="Add a product to your cart before checking out."
        action={
          <Link href="/products" className={buttonVariants({ size: "lg" })}>
            Browse the shop
          </Link>
        }
      />
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.45fr_1fr] lg:items-start">
      <div className="flex flex-col gap-6">
        <StepIndicator step={step} />

        {step === "details" ? (
          <>
            <div className="rounded-[2rem] border border-cocoa-900/6 bg-white p-5 shadow-card sm:p-7">
              <h2 className="mb-5 font-display text-xl font-semibold text-cocoa-900">
                Delivery details
              </h2>
              <CustomerForm
                values={values}
                errors={errors}
                onChange={handleChange}
                disabled={submitting}
              />
            </div>

            <div className="rounded-[2rem] border border-cocoa-900/6 bg-white p-5 shadow-card sm:p-7">
              <PaymentMethodSelect
                value={paymentMethod}
                onChange={setPaymentMethod}
                codAvailable={codAvailable}
                disabled={submitting}
              />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row-reverse">
              <Button
                type="button"
                size="lg"
                onClick={handleContinue}
                className="w-full sm:w-auto"
              >
                Continue to review
              </Button>
              <Link
                href="/products"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "w-full sm:w-auto",
                )}
              >
                Continue shopping
              </Link>
            </div>
          </>
        ) : (
          <ReviewOrder
            values={values}
            items={summaryItems}
            subtotal={subtotal}
            deliveryFee={deliveryFee}
            total={total}
            paymentMethod={paymentMethod}
            onBack={() => setStep("details")}
            onConfirm={handleConfirm}
            submitting={submitting}
            error={submitError}
          />
        )}
      </div>

      <aside className="lg:sticky lg:top-24 lg:self-start">
        <OrderSummary
          items={summaryItems}
          subtotal={subtotal}
          deliveryFee={deliveryFee}
          total={total}
        />
      </aside>
    </div>
  );
}

function StepIndicator({ step }: { step: Step }) {
  const steps: { id: Step; label: string }[] = [
    { id: "details", label: "Details" },
    { id: "review", label: "Review" },
  ];

  return (
    <ol className="inline-flex w-fit items-center gap-2 rounded-full border border-cocoa-900/8 bg-white p-1.5 text-sm shadow-soft">
      {steps.map((item, index) => {
        const active = step === item.id;
        return (
          <li key={item.id} className="flex items-center gap-2">
            {index > 0 ? (
              <span aria-hidden className="h-px w-5 bg-cocoa-900/12" />
            ) : null}
            <span
              className={cn(
                "flex items-center gap-2 rounded-full px-3 py-1 transition",
                active
                  ? "bg-peach-100 font-semibold text-brand-700"
                  : "text-cocoa-500",
              )}
            >
              <span
                className={cn(
                  "grid h-5 w-5 place-items-center rounded-full text-xs font-bold",
                  active
                    ? "bg-brand-700 text-cream-50"
                    : "bg-cream-200 text-cocoa-600",
                )}
              >
                {index + 1}
              </span>
              {item.label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

function CheckoutSkeleton() {
  return (
    <div className="grid gap-8 lg:grid-cols-[1.45fr_1fr] lg:items-start">
      <div className="flex flex-col gap-5 rounded-[2rem] border border-cocoa-900/6 bg-white p-6">
        <div className="h-7 w-40 animate-pulse rounded-full bg-peach-100" />
        {[0, 1, 2, 3].map((index) => (
          <div key={index} className="flex flex-col gap-2">
            <div className="h-4 w-28 animate-pulse rounded bg-peach-100" />
            <div className="h-12 w-full animate-pulse rounded-2xl bg-peach-100" />
          </div>
        ))}
      </div>
      <div className="h-72 animate-pulse rounded-[2rem] bg-peach-100" />
    </div>
  );
}
