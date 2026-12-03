import { ArrowRight, Plus, ShoppingCart, Trash2 } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import ShowcaseSection from "./ShowcaseSection";

export default function ActionsShowcase() {
  return (
    <ShowcaseSection
      id="actions"
      title="Buttons, badges and links"
      description="Solid primary & secondary button hierarchy constrained to our 3-color palette (no gradients)."
    >
      <div className="space-y-3">
        <p className="text-xs font-semibold text-muted-foreground">Variants</p>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="default">
            <ShoppingCart className="size-4" aria-hidden="true" />
            Primary action
          </Button>
          <Button variant="secondary">Secondary action</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">
            <Trash2 className="size-4" aria-hidden="true" />
            Remove
          </Button>
          <Button variant="link" asChild>
            <Link href="/">
              Text link
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>

      <div className="space-y-3">
        <p className="text-xs font-semibold text-muted-foreground">Sizes & states</p>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm" variant="secondary">
            Small (36px)
          </Button>
          <Button size="default">Default (44px)</Button>
          <Button size="lg">Large (48px)</Button>
          <Button size="icon" variant="outline" aria-label="Add item">
            <Plus className="size-4" aria-hidden="true" />
          </Button>
          <Button isLoading>Saving</Button>
          <Button disabled>Disabled</Button>
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-semibold text-muted-foreground">
          Badges (tight 2px radius — no pill badges)
        </p>
        <div className="flex flex-wrap gap-2">
          <Badge variant="default">In stock</Badge>
          <Badge variant="primary">Verified supplier</Badge>
          <Badge variant="accent">40% off</Badge>
          <Badge variant="outline">Sample available</Badge>
        </div>
      </div>

      <details className="rounded-control border border-border bg-surface p-3.5">
        <summary className="cursor-pointer text-sm font-medium text-foreground">
          More options
        </summary>
        <p className="mt-2 text-sm text-muted-foreground">
          Native details and summary work without client JavaScript.
        </p>
      </details>
    </ShowcaseSection>
  );
}
