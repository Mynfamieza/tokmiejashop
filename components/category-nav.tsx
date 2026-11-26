import Link from "next/link";
import type { Category } from "@/lib/types";
import { cn } from "@/lib/utils";

export function CategoryNav({
  categories,
  active = null,
  basePath = "/products",
}: {
  categories: Pick<Category, "slug" | "name">[];
  active?: string | null;
  basePath?: string;
}) {
  return (
    <nav
      aria-label="Kategori"
      className="flex flex-wrap items-center gap-2"
    >
      <Pill href={basePath} label="All" active={!active} />
      {categories.map((category) => (
        <Pill
          key={category.slug}
          href={`${basePath}?category=${category.slug}`}
          label={category.name}
          active={active === category.slug}
        />
      ))}
    </nav>
  );
}

function Pill({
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
        "rounded-full border px-4.5 py-2 text-sm font-semibold transition-all duration-200 active:scale-[0.97]",
        active
          ? "border-brand-700 bg-brand-700 text-cream-50 shadow-button"
          : "border-cocoa-900/8 bg-white text-cocoa-700 shadow-[0_2px_8px_-4px_rgba(35,26,24,0.1)] hover:border-brand-700/25 hover:bg-peach-50 hover:text-brand-700",
      )}
    >
      {label}
    </Link>
  );
}
