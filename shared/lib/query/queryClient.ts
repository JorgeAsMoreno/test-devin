import {
  QueryClient,
  defaultShouldDehydrateQuery,
} from "@tanstack/react-query";
import { isRetryableApiError, toApiError } from "@/shared/lib/http";

const ONE_MINUTE = 60 * 1000;

export function makeQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // With SSR, a non-zero staleTime avoids refetching on the client
        // immediately after hydration.
        staleTime: ONE_MINUTE,
        gcTime: 5 * ONE_MINUTE,
        refetchOnWindowFocus: false,
        retry: (failureCount, error) =>
          failureCount < 2 && isRetryableApiError(toApiError(error)),
      },
      mutations: {
        retry: false,
      },
      dehydrate: {
        // Lets the server stream queries that are still in flight to the client.
        shouldDehydrateQuery: (query) =>
          defaultShouldDehydrateQuery(query) ||
          query.state.status === "pending",
      },
    },
  });
}
