import Image from "next/image";
import { buttonVariants } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";

export function DuitNowPayment({
  orderNumber,
  total,
}: {
  orderNumber: string;
  total: number;
}) {
  return (
    <section
      aria-labelledby="duitnow-heading"
      lang="en"
      className="rounded-[2rem] border border-brand-700/15 bg-peach-100 p-6 shadow-card sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2
          id="duitnow-heading"
          className="font-display text-2xl font-semibold text-brand-700"
        >
          DuitNow QR Payment
        </h2>
        <span className="rounded-full bg-mango-300 px-3 py-1 text-xs font-bold text-cocoa-900">
          Manual QR
        </span>
      </div>

      <p
        role="status"
        className="mt-4 rounded-2xl border border-brand-700/15 bg-white/90 px-4 py-3 text-sm font-semibold text-brand-700 shadow-soft"
      >
        Awaiting payment verification
      </p>
      <p className="mt-3 text-sm leading-relaxed text-cocoa-700">
        Thanks for your order! TokMieja will verify your payment manually.
      </p>

      <dl className="mt-5 grid gap-4 rounded-[1.5rem] border border-cocoa-900/8 bg-white p-5 shadow-soft sm:grid-cols-2">
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-cocoa-500">
            Amount (MYR)
          </dt>
          <dd className="mt-1 font-display text-3xl font-bold text-brand-700">
            {formatPrice(total)}
          </dd>
        </div>
        <div className="min-w-0">
          <dt className="text-xs font-semibold uppercase tracking-wide text-cocoa-500">
            Order reference
          </dt>
          <dd className="mt-1 break-words font-display text-lg font-bold text-cocoa-900">
            {orderNumber}
          </dd>
        </div>
      </dl>

      <div className="mx-auto mt-6 max-w-xs overflow-hidden rounded-[1.75rem] border-4 border-white bg-white p-2 shadow-float">
        <Image
          src="/duitnow-qr.jpg"
          alt="TokMieja DuitNow QR — recipient SYARMIN BINTI MUHAMAD FA"
          width={591}
          height={796}
          unoptimized
          className="h-auto w-full rounded-2xl"
        />
      </div>

      <ol className="mt-6 list-decimal space-y-3 rounded-[1.5rem] bg-white/80 p-5 pl-9 text-sm leading-relaxed text-cocoa-700">
        <li>
          Scan with your bank or e-wallet app. Using the same phone?
          <strong> Download QR</strong> and select it from your gallery if
          supported.
        </li>
        <li>
          Check the recipient: <strong>SYARMIN BINTI MUHAMAD FA</strong>.
        </li>
        <li>
          Pay exactly <strong>{formatPrice(total)}</strong>. Enter this amount
          manually. Reference:{" "}
          <strong className="break-words">{orderNumber}</strong> (if available).
        </li>
        <li>Save your receipt.</li>
      </ol>

      <a
        href="/duitnow-qr.jpg"
        download="TokMieja-DuitNow-QR.jpg"
        className={`${buttonVariants({ size: "lg" })} mt-6 w-full sm:w-auto`}
      >
        Download QR
      </a>
    </section>
  );
}
