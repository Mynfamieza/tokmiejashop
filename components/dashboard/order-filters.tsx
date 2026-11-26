import Link from "next/link";
import { ORDER_STATUSES, ORDER_STATUS_LABELS } from "@/lib/order-status";
import { cn } from "@/lib/utils";

export function OrderFilters({ active }: { active: string | null }) {
  return (
    <div className="flex flex-wrap gap-2">
      <FilterChip href="/dashboard/orders" label="All" active={!active} />
      {ORDER_STATUSES.map((status) => (
        <FilterChip
          key={status}
          href={`/dashboard/orders?status=${status}`}
          label={ORDER_STATUS_LABELS[status]}
          active={active === status}
        />
      ))}
    </div>
  );
}

function FilterChip({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "rounded-full border px-4 py-1.5 text-xs font-semibold transition-all sm:text-sm",
        active
          ? "border-brand-700 bg-brand-700 text-cream-50 shadow-button"
          : "border-cocoa-900/10 bg-white text-cocoa-700 shadow-soft hover:border-brand-700/25 hover:bg-peach-50 hover:text-brand-700",
      )}
    >
      {label}
    </Link>
  );
}
