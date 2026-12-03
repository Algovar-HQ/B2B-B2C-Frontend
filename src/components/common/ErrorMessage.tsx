// coding-standard: maintained
"use client";

import { Alert, Button } from "@/components/ui";

/** Content of an `error.tsx`. `retry` loads the data again, `reset` would only render the old answer. */
export default function ErrorMessage({ retry }: { retry: () => void }) {
  return (
    <div className="flex flex-col items-start gap-4">
      <Alert tone="error" title="This page could not be loaded">
        Check your connection, then try again.
      </Alert>
      <Button onClick={retry}>Try again</Button>
    </div>
  );
}
