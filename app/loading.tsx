import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Loading() {
  return (
    <div className="flex min-h-full flex-col">
      <SiteHeader />

      <main className="flex-1">
        <section className="container-page pt-5 pb-7 sm:pt-8 sm:pb-10">
          <div className="h-72 animate-pulse rounded-[2rem] bg-peach-100 sm:h-80" />
        </section>

        <div className="container-page flex flex-wrap gap-2">
          {[0, 1, 2].map((index) => (
            <div
              key={index}
              className="h-10 w-24 animate-pulse rounded-full bg-peach-100"
            />
          ))}
        </div>

        <section className="container-page pt-8">
          <div className="grid overflow-hidden rounded-[2rem] border border-cocoa-900/6 bg-white shadow-soft md:grid-cols-2">
            <div className="aspect-square animate-pulse bg-peach-100 md:min-h-[26rem]" />
            <div className="flex flex-col justify-center gap-4 p-6 sm:p-10">
              <div className="h-6 w-24 animate-pulse rounded-full bg-peach-100" />
              <div className="h-9 w-3/4 animate-pulse rounded-xl bg-peach-100" />
              <div className="h-4 w-full animate-pulse rounded bg-peach-100" />
              <div className="h-4 w-2/3 animate-pulse rounded bg-peach-100" />
              <div className="h-12 w-48 animate-pulse rounded-full bg-peach-100" />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
