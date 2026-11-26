import { cn } from "@/lib/utils";

export function StatCard({
  label,
  value,
  hint,
  className,
}: {
  label: string;
  value: string | number;
  hint?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-[1.5rem] border border-cocoa-900/6 bg-white p-4 shadow-soft transition duration-200 hover:-translate-y-0.5 hover:shadow-card sm:p-5",
        className,
      )}
    >
      <p className="text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-cocoa-500">
        {label}
      </p>
      <p className="mt-2 font-display text-2xl font-bold text-cocoa-900 sm:text-3xl">
        {value}
      </p>
      {hint ? <p className="mt-1 text-xs text-cocoa-500">{hint}</p> : null}
    </div>
  );
}
