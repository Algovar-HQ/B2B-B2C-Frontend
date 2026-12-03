import Link from "next/link";
import { Badge, Button } from "@/components/ui";
import ShowcaseSection from "./ShowcaseSection";

export default function ActionsShowcase() {
  return (
    <ShowcaseSection
      id="actions"
      title="Buttons, links and disclosure"
      description="One button style, quiet text links, and native interactive elements."
    >
      <div className="flex flex-wrap items-center gap-3">
        <Button type="button">Primary action</Button>
        <Button type="button" disabled>
          Disabled
        </Button>
        <Link
          href="/"
          className="text-sm font-medium text-primary hover:underline focus-visible:outline-2 focus-visible:outline-ring"
        >
          Text link →
        </Link>
        <Link
          href="/style-guide"
          className="text-sm text-muted-foreground hover:underline focus-visible:outline-2 focus-visible:outline-ring"
        >
          Quiet link
        </Link>
      </div>

      <div className="flex flex-wrap gap-2">
        <Badge>New</Badge>
        <Badge>Best seller</Badge>
        <Badge>Sample available</Badge>
      </div>

      <details className="rounded-control border border-border bg-surface p-3">
        <summary className="cursor-pointer text-sm font-medium text-foreground">
          More options
        </summary>
        <p className="mt-2 text-sm text-muted-foreground">
          Native details and summary need no client JavaScript.
        </p>
      </details>

      <dialog
        open
        className="w-full max-w-sm rounded-surface border border-border bg-surface p-4 shadow-overlay"
      >
        <p className="text-sm font-semibold text-foreground">Dialog example</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Static open dialog shown for styling reference.
        </p>
        <div className="mt-3">
          <Button type="button">Got it</Button>
        </div>
      </dialog>
    </ShowcaseSection>
  );
}
