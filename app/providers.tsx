"use client";

import { ERROR_CODE } from "@/lib/error-code";
import {
  MutationCache,
  QueryCache,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { PropsWithChildren, useState } from "react";
import { Toaster } from "sonner";
import { ErrorHandler } from "./_exception-handling";
import { API_CACHE_TIME_IN_MS, API_STALE_TIME_IN_MS } from "./config.client";
import { AuthProvider } from "./provider/auth-provider";

// --------------------------------------------------//
//                     Custom Retry                  //
// --------------------------------------------------//
const customRetry = (failureCount: number, error: any) => {
  const noRetryStatusCodes = [400, 401, 403, 404, 422, 429, 409, 503];
  if (noRetryStatusCodes.includes(error.status)) {
    return false;
  }

  if ((error as any)?.errorCode === ERROR_CODE.SERVER.RATE_LIMIT_EXCEEDED) {
    return false;
  }

  return failureCount < 3;
};

// --------------------------------------------------//
//                      Providers                    //
// --------------------------------------------------//
export const Providers = ({ children }: PropsWithChildren) => {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            retry: customRetry,
            staleTime: API_STALE_TIME_IN_MS, // 5 minutes
            gcTime: API_CACHE_TIME_IN_MS, // 10 minutes
            refetchOnWindowFocus: false,
            refetchOnReconnect: false,
            refetchOnMount: true,
          },
          mutations: {
            retry: customRetry,
          },
        },
        queryCache: new QueryCache({
          onError: (err) => {
            ErrorHandler.handle(err);
          },
        }),
        mutationCache: new MutationCache({
          onError: (err) => {
            ErrorHandler.handle(err);
          },
        }),
      }),
  );

  return (
    <>
      <Toaster
        position="top-right"
        richColors
        closeButton
        toastOptions={{
          className:
            "rounded-xl border border-gray-200 dark:border-gray-800 shadow-md",
        }}
      />
      <QueryClientProvider client={queryClient}>
        <AuthProvider>{children}</AuthProvider>
      </QueryClientProvider>
    </>
  );
};
