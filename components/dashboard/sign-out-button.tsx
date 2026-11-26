"use client";

import { useTransition } from "react";
import { signOutOwner } from "@/app/dashboard/actions";

export function SignOutButton() {
  const [pending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={pending}
      onClick={() =>
        startTransition(async () => {
          await signOutOwner();
        })
      }
      className="rounded-full border border-cocoa-900/10 bg-white px-4 py-2 text-xs font-semibold text-cocoa-700 shadow-soft transition hover:border-brand-700/35 hover:bg-peach-50 hover:text-brand-700 disabled:opacity-60"
    >
      {pending ? "Signing out..." : "Sign out"}
    </button>
  );
}
