"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Overview" },
  { href: "/dashboard/orders", label: "Orders" },
  { href: "/dashboard/products", label: "Products" },
  { href: "/dashboard/categories", label: "Categories" },
  { href: "/dashboard/finance", label: "Finance" },
];

export function DashboardNav() {
  const pathname = usePathname();

  return (
    <nav
      className="inline-flex max-w-full flex-wrap gap-1 rounded-full border border-cocoa-900/8 bg-white/90 p-1 shadow-soft"
      aria-label="Navigasi papan pemuka"
    >
      {NAV_ITEMS.map((item) => {
        const active =
          item.href === "/dashboard"
            ? pathname === "/dashboard"
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "rounded-full px-4 py-1.5 text-sm font-semibold transition-all",
              active
                ? "bg-brand-700 text-cream-50 shadow-button"
                : "text-cocoa-600 hover:bg-peach-100/80 hover:text-brand-700",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
