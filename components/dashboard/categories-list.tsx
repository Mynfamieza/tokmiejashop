import Link from "next/link";
import { CategoryActiveToggle } from "@/components/dashboard/category-active-toggle";
import { Badge } from "@/components/ui/badge";
import type { Category } from "@/lib/types";

const EDIT_LINK_CLASS =
  "rounded-full border border-cocoa-900/12 bg-white px-3.5 py-1.5 text-xs font-semibold text-cocoa-700 shadow-soft transition hover:border-brand-700/35 hover:bg-peach-50 hover:text-brand-700";

export function CategoriesList({
  categories,
  productCounts,
}: {
  categories: Category[];
  productCounts: Record<string, number>;
}) {
  if (categories.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-[2rem] border border-dashed border-cocoa-900/12 bg-white px-6 py-14 text-center shadow-soft">
        <p className="font-display text-xl font-semibold text-cocoa-900">
          No categories yet
        </p>
        <p className="text-sm text-cocoa-500">
          Create a category so products can be grouped on the storefront.
        </p>
        <Link
          href="/dashboard/categories/new"
          className="rounded-full bg-brand-700 px-5 py-2.5 text-sm font-semibold text-cream-50 shadow-button transition hover:bg-brand-800"
        >
          Add category
        </Link>
      </div>
    );
  }

  return (
    <>
      {/* Desktop */}
      <div className="hidden overflow-hidden rounded-[2rem] border border-cocoa-900/6 bg-white shadow-card md:block">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-cocoa-900/8 bg-peach-100/50 text-xs uppercase tracking-wider text-cocoa-500">
            <tr>
              <th className="px-5 py-3.5 font-semibold">Category</th>
              <th className="px-5 py-3.5 font-semibold">Products</th>
              <th className="px-5 py-3.5 font-semibold">Sort order</th>
              <th className="px-5 py-3.5 font-semibold">Status</th>
              <th className="px-5 py-3.5 text-right font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-cocoa-900/6">
            {categories.map((category) => (
              <tr
                key={category.id}
                className="transition-colors hover:bg-peach-50/55"
              >
                <td className="px-5 py-3.5">
                  <p className="font-semibold text-cocoa-900">
                    {category.name}
                  </p>
                  <p className="text-xs text-cocoa-500">/{category.slug}</p>
                </td>
                <td className="px-5 py-3.5 font-medium text-cocoa-700">
                  {productCounts[category.slug] ?? 0}
                </td>
                <td className="px-5 py-3.5 text-cocoa-600">
                  {category.sort_order}
                </td>
                <td className="px-5 py-3.5">
                  <Badge variant={category.active ? "success" : "neutral"}>
                    {category.active ? "Active" : "Inactive"}
                  </Badge>
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      href={`/dashboard/categories/${category.id}/edit`}
                      className={EDIT_LINK_CLASS}
                    >
                      Edit
                    </Link>
                    <CategoryActiveToggle
                      id={category.id}
                      active={category.active}
                      name={category.name}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile */}
      <ul className="flex flex-col gap-3 md:hidden">
        {categories.map((category) => (
          <li
            key={category.id}
            className="rounded-[1.5rem] border border-cocoa-900/6 bg-white p-4 shadow-soft"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-semibold text-cocoa-900">{category.name}</p>
                <p className="text-xs text-cocoa-500">/{category.slug}</p>
              </div>
              <Badge variant={category.active ? "success" : "neutral"}>
                {category.active ? "Active" : "Inactive"}
              </Badge>
            </div>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-cocoa-500">
              <span>{productCounts[category.slug] ?? 0} products</span>
              <span>Sort order {category.sort_order}</span>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <Link
                href={`/dashboard/categories/${category.id}/edit`}
                className={EDIT_LINK_CLASS}
              >
                Edit
              </Link>
              <CategoryActiveToggle
                id={category.id}
                active={category.active}
                name={category.name}
              />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
