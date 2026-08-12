/**
 * Runtime configuration. Values prefixed with NEXT_PUBLIC_ are inlined into the
 * browser bundle by Next, so they must be referenced statically (no dynamic
 * property access) and must never hold secrets.
 */

const publicApiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL ?? "/api";

export const env = {
  apiBaseUrl: publicApiBaseUrl,
  mockApiEnabled: process.env.NEXT_PUBLIC_ENABLE_MOCK_API !== "false",
} as const;

/**
 * Absolute origin used when a request is issued from the server, where a
 * relative URL has nothing to resolve against.
 */
function serverOrigin(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit !== undefined && explicit !== "") return explicit;

  const vercelUrl = process.env.VERCEL_URL;
  if (vercelUrl !== undefined && vercelUrl !== "")
    return `https://${vercelUrl}`;

  return `http://localhost:${process.env.PORT ?? "3000"}`;
}

/** Resolves a request path against the API base URL, on the server and in the browser. */
export function resolveApiUrl(path: string): URL {
  const base = env.apiBaseUrl.endsWith("/")
    ? env.apiBaseUrl.slice(0, -1)
    : env.apiBaseUrl;
  const suffix = path.startsWith("/") ? path : `/${path}`;

  if (base.startsWith("http://") || base.startsWith("https://")) {
    return new URL(`${base}${suffix}`);
  }

  const origin =
    typeof window === "undefined" ? serverOrigin() : window.location.origin;
  return new URL(`${base}${suffix}`, origin);
}
