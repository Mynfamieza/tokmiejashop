import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Loading() {
  return (
    <div className="flex min-h-full flex-col">
      <SiteHeader />
      <main className="container-page flex-1 py-8 sm:py-12">
        <div className="h-8 w-36 animate-pulse rounded-full bg-peach-100" />

        <div className="mt-6 grid gap-7 lg:grid-cols-2 lg:gap-10">
          <div className="aspect-square animate-pulse rounded-[2rem] bg-peach-100" />

          <div className="flex flex-col gap-5 rounded-[2rem] border border-cocoa-900/6 bg-white p-6 sm:p-8">
            <div className="h-6 w-24 animate-pulse rounded-full bg-peach-100" />
            <div className="h-9 w-3/4 animate-pulse rounded-xl bg-peach-100" />
            <div className="h-8 w-28 animate-pulse rounded-xl bg-peach-100" />
            <div className="h-4 w-full animate-pulse rounded bg-peach-100" />
            <div className="h-4 w-2/3 animate-pulse rounded bg-peach-100" />
            <div className="h-13 w-52 animate-pulse rounded-full bg-peach-100" />
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
