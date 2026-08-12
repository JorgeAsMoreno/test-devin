import { cache } from "react";
import {
  dehydrate,
  type FetchQueryOptions,
  type QueryClient,
} from "@tanstack/react-query";
import { makeQueryClient } from "./queryClient";

/**
 * One QueryClient per server request, shared by every Server Component in that
 * render so sibling prefetches deduplicate instead of refetching.
 */
export const getServerQueryClient = cache(makeQueryClient);

/**
 * Prefetches on the server and returns the state to hand to <HydrationBoundary>.
 * Failures are swallowed on purpose: the client refetches and renders the error
 * state rather than blowing up the whole server render.
 */
export async function prefetch(
  ...optionsList: FetchQueryOptions[]
): Promise<ReturnType<typeof dehydrate>> {
  const queryClient: QueryClient = getServerQueryClient();

  await Promise.all(
    optionsList.map((options) => queryClient.prefetchQuery(options)),
  );

  return dehydrate(queryClient);
}
