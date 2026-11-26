import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Loading() {
  return (
    <div className="flex min-h-full flex-col">
      <SiteHeader />

      <main className="container-page flex-1 py-6 sm:py-10">
        <div className="h-36 animate-pulse rounded-[2rem] bg-peach-100" />

        <div className="mt-6 flex flex-wrap gap-2">
          {[0, 1, 2, 3].map((index) => (
            <div
              key={index}
              className="h-10 w-24 animate-pulse rounded-full bg-peach-100"
            />
          ))}
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          {[0, 1, 2, 3, 4, 5].map((index) => (
            <div
              key={index}
              className="overflow-hidden rounded-[1.65rem] border border-cocoa-900/6 bg-white p-3"
            >
              <div className="aspect-square animate-pulse rounded-[1.25rem] bg-peach-100" />
              <div className="flex flex-col gap-2 px-1.5 pt-3.5">
                <div className="h-3 w-16 animate-pulse rounded bg-peach-100" />
                <div className="h-4 w-3/4 animate-pulse rounded bg-peach-100" />
                <div className="mt-2 h-6 w-20 animate-pulse rounded-full bg-peach-100" />
              </div>
            </div>
          ))}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
