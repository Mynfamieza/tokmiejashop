export function DataError({ message }: { message: string }) {
  return (
    <div className="rounded-2xl border border-brand-200 bg-brand-50 px-4 py-3.5 text-sm font-medium text-brand-800 shadow-soft">
      We could not load data from Supabase: {message}
    </div>
  );
}
