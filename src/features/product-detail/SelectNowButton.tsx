// coding-standard: maintained
"use client";

import { Button } from "@/components/ui";

/** Small round button of the side panel that scrolls back up to the options of the same product page. */
export default function SelectNowButton() {
  return (
    <Button
      variant="outline"
      onClick={(event) =>
        // Not an id: Next.js keeps the previous product hidden in the DOM.
        event.currentTarget.closest("article")?.querySelector("[data-options]")?.scrollIntoView({ block: "center" })
      }
      className="h-6 min-h-0 rounded-full border-foreground px-2 py-0 text-xs font-semibold"
    >
      Select now
    </Button>
  );
}
