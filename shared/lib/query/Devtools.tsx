"use client";

import dynamic from "next/dynamic";

/**
 * Devtools are loaded lazily and only in development so they never reach the
 * production bundle.
 */
const ReactQueryDevtools = dynamic(
  () =>
    import("@tanstack/react-query-devtools").then(
      (mod) => mod.ReactQueryDevtools,
    ),
  { ssr: false },
);

export function QueryDevtools() {
  if (process.env.NODE_ENV === "production") return null;
  return <ReactQueryDevtools initialIsOpen={false} />;
}
