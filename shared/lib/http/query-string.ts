export type QueryValue = string | number | boolean | undefined | null;
export type QueryParams = Record<string, QueryValue | readonly QueryValue[]>;

/** Serializes params, dropping empty values so query keys stay stable. */
export function appendQueryParams(
  url: URL,
  params: QueryParams | undefined,
): URL {
  if (params === undefined) return url;

  for (const [key, value] of Object.entries(params)) {
    const values = Array.isArray(value) ? value : [value];
    for (const item of values) {
      if (item === undefined || item === null || item === "") continue;
      url.searchParams.append(key, String(item));
    }
  }

  url.searchParams.sort();
  return url;
}
