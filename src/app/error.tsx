"use client";

import { useEffect } from "react";
import { forgetFailedLoads } from "@/lib/load-once";

/**
 * Fallback for unexpected errors below the root layout, including the `/learn` layout. The
 * likeliest cause is a module's structure or its board drawings failing to load (they load on
 * demand, ADR-0011 and ADR-0013), for example after a network drop; "Try again" loads it again.
 *
 * Every page ships this boundary in its first load, so it avoids the UI kit (the Button
 * component alone added about 19 KB to the home page).
 */
export default function AppError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error("[archiverse]", error);
  }, [error]);

  return (
    <main className="flex h-full items-center justify-center px-6">
      <div role="alert" className="flex max-w-md flex-col items-start gap-4">
        <h1 className="text-title font-semibold text-paper">This page didn’t load</h1>
        <p className="text-reading text-graphite">
          Part of the learning studio couldn’t be loaded. This is usually a dropped connection. Your
          progress is saved in this browser and isn’t affected.
        </p>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => {
              forgetFailedLoads();
              retry();
            }}
            className="h-8 rounded-lg bg-primary px-2.5 text-sm font-medium text-primary-foreground outline-none hover:bg-primary/80 focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            Try again
          </button>
          {/* A full page load on purpose: it starts clean after a failure, and next/link would
              add ~3 KB to every page. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a
            href="/"
            className="text-caption font-medium text-paper underline decoration-rule-strong underline-offset-4 hover:decoration-paper"
          >
            Go to the start
          </a>
        </div>
      </div>
    </main>
  );
}
