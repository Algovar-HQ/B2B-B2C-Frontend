import { Badge, Card } from "@/components/ui";

export type PlaceholderCardProps = {
  title: string;
  description: string;
  tags: string[];
};

/**
 * PLACEHOLDER / REFERENCE COMPONENT
 * ---------------------------------
 * Copy this file when adding a new feature component.
 *
 * Where things go:
 *   app/                 -> routes only; pages compose components, no markup logic here
 *   components/ui/       -> generic, reusable primitives (Button, Card, Badge...)
 *   components/layout/   -> chrome shared by many pages (SiteHeader, SiteFooter)
 *   components/examples/ -> this reference component; delete once real features exist
 *   lib/                 -> shared data, constants, helpers (no JSX)
 *
 * Conventions demonstrated here:
 *   - one component per file, default export + exported prop type
 *   - import via the "@/..." alias instead of long relative paths
 *   - Server Component by default; add "use client" only for state/events/browser APIs
 *   - pages pass data down as props: <PlaceholderCard {...data} />
 */
export default function PlaceholderCard({
  title,
  description,
  tags,
}: PlaceholderCardProps) {
  return (
    <Card title={title} description={description}>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <Badge key={tag}>{tag}</Badge>
        ))}
      </div>
      <p className="mt-4 text-xs text-zinc-400 dark:text-zinc-500">
        components/examples/PlaceholderCard.tsx
      </p>
    </Card>
  );
}
