import type { z } from "zod";
import { resolveApiUrl } from "@/shared/config/env";
import { ApiRequestError, apiErrorFromResponse } from "./errors";
import { appendQueryParams, type QueryParams } from "./query-string";

type HttpMethod = "GET" | "POST" | "PATCH" | "PUT" | "DELETE";

type RequestOptions<TSchema extends z.ZodType> = {
  path: string;
  /** Contract the response must satisfy; omit for endpoints with no body. */
  schema?: TSchema;
  query?: QueryParams;
  body?: unknown;
  signal?: AbortSignal;
  headers?: Record<string, string>;
};

async function parseBody(response: Response): Promise<unknown> {
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return undefined;

  try {
    return (await response.json()) as unknown;
  } catch {
    return undefined;
  }
}

async function request<TSchema extends z.ZodType>(
  method: HttpMethod,
  options: RequestOptions<TSchema>,
): Promise<z.output<TSchema>> {
  const url = appendQueryParams(resolveApiUrl(options.path), options.query);

  let response: Response;
  try {
    response = await fetch(url, {
      method,
      // Sends the HttpOnly session cookie to the Route Handler boundary.
      credentials: "include",
      headers: {
        Accept: "application/json",
        ...(options.body === undefined
          ? {}
          : { "Content-Type": "application/json" }),
        ...options.headers,
      },
      ...(options.body === undefined
        ? {}
        : { body: JSON.stringify(options.body) }),
      ...(options.signal === undefined ? {} : { signal: options.signal }),
    });
  } catch (cause) {
    throw new ApiRequestError({
      kind: "network",
      message: cause instanceof Error ? cause.message : "Request failed",
    });
  }

  const body = await parseBody(response);

  if (!response.ok) {
    throw new ApiRequestError(apiErrorFromResponse(response.status, body));
  }

  if (options.schema === undefined) {
    return undefined as z.output<TSchema>;
  }

  const parsed = options.schema.safeParse(body);
  if (!parsed.success) {
    throw new ApiRequestError({
      kind: "contract",
      message: `Response for ${method} ${options.path} did not match its contract: ${parsed.error.message}`,
    });
  }

  return parsed.data;
}

export const http = {
  get: <TSchema extends z.ZodType>(options: RequestOptions<TSchema>) =>
    request("GET", options),
  post: <TSchema extends z.ZodType>(options: RequestOptions<TSchema>) =>
    request("POST", options),
  patch: <TSchema extends z.ZodType>(options: RequestOptions<TSchema>) =>
    request("PATCH", options),
  put: <TSchema extends z.ZodType>(options: RequestOptions<TSchema>) =>
    request("PUT", options),
  delete: <TSchema extends z.ZodType>(options: RequestOptions<TSchema>) =>
    request("DELETE", options),
};
