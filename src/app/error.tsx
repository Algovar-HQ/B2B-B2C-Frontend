"use client";

import { useEffect } from "react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[60vh] w-full max-w-page items-center justify-center px-4 py-12 sm:px-6">
      <div className="w-full max-w-md space-y-4">
        <Alert tone="error" title="Unable to load this view">
          Something interrupted the request. Try loading this section again.
        </Alert>
        <Button onClick={reset}>Try again</Button>
      </div>
    </div>
  );
}
