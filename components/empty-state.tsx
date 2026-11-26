import type { ReactNode } from "react";
import { BowlIcon } from "@/components/icons";

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3.5 rounded-[2rem] border border-dashed border-cocoa-900/12 bg-white/80 px-6 py-14 text-center shadow-soft">
      <span className="grid h-15 w-15 place-items-center rounded-[1.35rem] bg-peach-100 text-brand-700">
        <BowlIcon className="h-7 w-7" />
      </span>
      <h3 className="font-display text-xl font-semibold text-cocoa-900">
        {title}
      </h3>
      {description ? (
        <p className="max-w-md text-sm text-cocoa-600">{description}</p>
      ) : null}
      {action}
    </div>
  );
}
