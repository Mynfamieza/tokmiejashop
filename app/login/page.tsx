import type { Metadata } from "next";
import Link from "next/link";
import { LeafSprigAccent } from "@/components/botanical-accents";
import { BrandMark } from "@/components/brand-mark";
import { LockIcon } from "@/components/icons";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { LoginForm } from "./login-form";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Log masuk",
  description: "Log masuk pemilik TokMieja Shop.",
};

export default function LoginPage() {
  return (
    <main className="relative flex min-h-full flex-col overflow-hidden bg-cream-50">
      <LeafSprigAccent className="pointer-events-none absolute -right-12 -top-12 h-72 w-72 text-brand-700 opacity-[0.06]" />
      <LeafSprigAccent className="pointer-events-none absolute -bottom-16 -left-16 h-72 w-72 rotate-180 text-brand-700 opacity-[0.05]" />

      <div className="container-page relative flex flex-1 items-center justify-center py-12 sm:py-16">
        <div className="w-full max-w-md">
          <div className="mb-8 flex flex-col items-center gap-3.5 text-center">
            <BrandMark />
            <span className="inline-flex items-center gap-2 rounded-full bg-mango-300/80 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-cocoa-900 shadow-soft">
              <LockIcon className="h-3.5 w-3.5 text-brand-700" strokeWidth={2} />
              Akses pemilik
            </span>
            <h1 className="font-display text-3xl font-semibold text-cocoa-900">
              Log masuk pemilik
            </h1>
            <p className="text-sm text-cocoa-600">
              Halaman ini khas untuk pemilik kedai. Akaun pelanggan akan
              datang dalam fasa seterusnya.
            </p>
          </div>

          <LoginForm configured={isSupabaseConfigured} />

          <p className="mt-8 text-center text-sm text-cocoa-500">
            <Link
              href="/"
              className="font-semibold text-brand-700 transition-colors hover:text-brand-800 hover:underline"
            >
              Kembali ke kedai
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
