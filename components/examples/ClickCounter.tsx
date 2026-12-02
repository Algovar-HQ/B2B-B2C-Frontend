"use client";

import { useState } from "react";
import { Button } from "@/components/ui";

/**
 * Client Component example: it needs state and an event handler, so it starts
 * with the "use client" directive. Server pages can still render it (see app/page.tsx).
 */
export default function ClickCounter() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex items-center gap-4">
      <span className="text-sm text-zinc-600 dark:text-zinc-400" aria-live="polite">
        Clicks: {count}
      </span>
      <Button variant="secondary" onClick={() => setCount((value) => value + 1)}>
        Increment
      </Button>
    </div>
  );
}
