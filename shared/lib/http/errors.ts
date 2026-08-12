import { z } from "zod";

/** Every failure the UI has to react to, as a discriminated union. */
export type ApiError =
  | { kind: "network"; message: string }
  | { kind: "unauthorized" }
  | { kind: "forbidden" }
  | { kind: "notFound" }
  | { kind: "conflict"; message: string }
  | { kind: "validation"; fields: Record<string, string[]>; message: string }
  | { kind: "server"; status: number; message: string }
  /** The response was well-formed HTTP but did not match the declared contract. */
  | { kind: "contract"; message: string };

/**
 * Errors are thrown rather than returned so TanStack Query can surface them,
 * and carry the union in `error` so callers can switch on `kind`.
 */
export class ApiRequestError extends Error {
  readonly error: ApiError;

  constructor(error: ApiError) {
    super(describeApiError(error));
    this.name = "ApiRequestError";
    this.error = error;
  }
}

export function isApiRequestError(value: unknown): value is ApiRequestError {
  return value instanceof ApiRequestError;
}

/** Narrows any thrown value to the union so callers never have to handle `unknown`. */
export function toApiError(value: unknown): ApiError {
  if (isApiRequestError(value)) return value.error;
  if (value instanceof Error)
    return { kind: "network", message: value.message };
  return { kind: "network", message: "Unexpected error" };
}

export function describeApiError(error: ApiError): string {
  switch (error.kind) {
    case "network":
      return "The server could not be reached.";
    case "unauthorized":
      return "Your session has expired. Sign in again to continue.";
    case "forbidden":
      return "You do not have permission to perform this action.";
    case "notFound":
      return "The requested resource no longer exists.";
    case "conflict":
      return error.message;
    case "validation":
      return error.message;
    case "server":
      return "Something went wrong on our side. Please try again.";
    case "contract":
      return "The server returned unexpected data.";
  }
}

/** 4xx responses are the caller's fault, so retrying them is pointless. */
export function isRetryableApiError(error: ApiError): boolean {
  return error.kind === "network" || error.kind === "server";
}

const errorBodySchema = z.object({
  message: z.string().optional(),
  fields: z.record(z.string(), z.array(z.string())).optional(),
});

/** Maps an HTTP status plus its (best-effort parsed) body onto the union. */
export function apiErrorFromResponse(status: number, body: unknown): ApiError {
  const parsed = errorBodySchema.safeParse(body);
  const message = parsed.success ? parsed.data.message : undefined;

  switch (status) {
    case 401:
      return { kind: "unauthorized" };
    case 403:
      return { kind: "forbidden" };
    case 404:
      return { kind: "notFound" };
    case 409:
      return {
        kind: "conflict",
        message: message ?? "This record was already modified.",
      };
    case 400:
    case 422:
      return {
        kind: "validation",
        fields: parsed.success ? (parsed.data.fields ?? {}) : {},
        message: message ?? "Some fields are invalid.",
      };
    default:
      return {
        kind: "server",
        status,
        message: message ?? `Request failed with status ${status}.`,
      };
  }
}
