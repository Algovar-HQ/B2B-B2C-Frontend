// coding-standard: maintained
"use client";

import { MutationCache, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { Toaster } from "@/components/common";
import { ActionError } from "@/lib/callAction";
import { addToast } from "@/stores/toast.store";
import type { FormResult } from "@/types/form";

function createQueryClient() {
  return new QueryClient({
    // The one place that turns the answer to a write into a notification.
    mutationCache: new MutationCache({
      onSuccess: (result, variables, onMutateResult, mutation) => {
        // A hook with `meta: { showNotification: false }` leaves its success to the component.
        if (mutation.meta?.showNotification === false) return;
        // Every mutation answers with this result: the backend's answer or a Server Action's.
        const { message, link } = result as FormResult;
        if (message) addToast({ tone: "success", title: message, link });
      },
      onError: (error) => {
        const title =
          error instanceof ActionError
            ? error.message
            : "This did not work. Check your connection, then try again.";
        if (title) addToast({ tone: "error", title });
      },
    }),
    defaultOptions: {
      queries: { staleTime: 60_000, refetchOnWindowFocus: false },
      mutations: {
        // Fail at once when offline. The default waits, and sends the write once back online.
        networkMode: "always",
        // Do not keep what was sent, such as a password, in memory.
        gcTime: 0,
      },
    },
  });
}

let browserQueryClient: QueryClient | undefined;

/** One client per server render, one shared client in the browser. */
function getQueryClient() {
  if (typeof window === "undefined") return createQueryClient();
  browserQueryClient ??= createQueryClient();
  return browserQueryClient;
}

/** TanStack Query and the notifications for the whole site. */
export default function QueryProvider({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={getQueryClient()}>
      {children}
      <Toaster />
    </QueryClientProvider>
  );
}
