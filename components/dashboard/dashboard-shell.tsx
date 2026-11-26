import Link from "next/link";
import type { ReactNode } from "react";
import { BrandMark } from "@/components/brand-mark";
import { DashboardNav } from "./dashboard-nav";
import { SignOutButton } from "./sign-out-button";

export function DashboardShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-full flex-col bg-cream-50">
      <header className="sticky top-0 z-40 border-b border-cocoa-900/6 bg-cream-50/92 backdrop-blur-md">
        <div className="container-page flex h-17 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <BrandMark />
            <span className="hidden rounded-full bg-mango-300/80 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-cocoa-900 sm:inline">
              Owner Studio
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="hidden rounded-full border border-cocoa-900/10 bg-white px-4 py-2 text-xs font-semibold text-cocoa-700 shadow-soft transition hover:border-brand-700/30 hover:text-brand-700 sm:inline-flex"
            >
              View store
            </Link>
            <SignOutButton />
          </div>
        </div>

        <div className="container-page pb-3.5">
          <DashboardNav />
        </div>
      </header>

      <main className="container-page flex-1 py-7 sm:py-9">{children}</main>
    </div>
  );
}
