import { Badge } from "@/components/ui/badge";
import { Paragraph, Text } from "@/components/ui/typography";
import ShowcaseSection from "./ShowcaseSection";

const containers = [
  {
    name: "max-w-page",
    token: "--layout-page-max: 90rem (1440px)",
    widthClass: "w-full max-w-page",
    usage: "Storefront header, footer, and main page container",
  },
  {
    name: "max-w-3xl",
    token: "Tailwind 48rem (768px)",
    widthClass: "w-full max-w-3xl",
    usage: "Search bar, checkout forms, and focused settings",
  },
  {
    name: "max-w-prose",
    token: "--layout-prose-max: 65ch",
    widthClass: "w-full max-w-prose",
    usage: "Product descriptions, terms, and readable body copy",
  },
];

const gridDemoItems = ["Slot 1", "Slot 2", "Slot 3", "Slot 4"];

const controlGuide = [
  {
    goal: "Change brand colors (3 families only)",
    where: "src/styles/tokens.css",
    how: "Edit --palette-neutral-*, --palette-primary-*, --palette-accent-* and :root / .dark semantics.",
  },
  {
    goal: "Change corner roundness (8px max)",
    where: "src/styles/tokens.css",
    how: "Edit --radius-control (4px), --radius-surface (6px), or --palette-radius-xl (8px max).",
  },
  {
    goal: "Adjust card & modal shadows",
    where: "src/styles/tokens.css",
    how: "Edit --shadow-surface and --shadow-overlay in both :root and .dark blocks.",
  },
  {
    goal: "Change page width or grid card width",
    where: "src/styles/tokens.css",
    how: "Edit --layout-page-max (1440px), --layout-prose-max (65ch), or --layout-product-min (224px).",
  },
  {
    goal: "Adjust solid button variants or sizes",
    where: "src/components/ui/button.tsx",
    how: "Update buttonVariants (cva) using semantic tokens only — no gradient buttons.",
  },
  {
    goal: "Change UI or mono fonts",
    where: "src/app/layout.tsx + tokens.css",
    how: "Swap Google font import in RootLayout and update --font-sans / --font-mono.",
  },
  {
    goal: "Add a new Radix UI primitive",
    where: "src/components/ui/",
    how: "Run npx shadcn@latest add <name>; verify globals.css still imports ../styles/tokens.css.",
  },
];

export default function LayoutAndControlShowcase() {
  return (
    <ShowcaseSection
      id="layout"
      title="Containers, grid sizing & how to control variables"
      description="Container constraints, responsive product grid sizing, stacking tokens, and an exact edit guide."
    >
      {/* Container Scale */}
      <div className="space-y-3">
        <Paragraph size="xs" tone="muted" strong>
          Page &amp; content containers
        </Paragraph>
        <div className="space-y-2.5">
          {containers.map((item) => (
            <div key={item.name} className="space-y-1">
              <div
                className={`${item.widthClass} rounded-control border border-border-strong bg-surface-muted px-3 py-2 text-xs`}
              >
                <Text tone="primary" strong className="font-mono">
                  {item.name}
                </Text>{" "}
                <Text tone="muted">({item.token})</Text>
              </div>
              <Paragraph size="xs" tone="subtle">{item.usage}</Paragraph>
            </div>
          ))}
        </div>
      </div>

      {/* Product Grid Token Preview */}
      <div className="space-y-2">
        <Paragraph size="xs" tone="muted" strong>
          Responsive product grid (minmax(var(--layout-product-min), 1fr))
        </Paragraph>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(min(var(--layout-product-min),100%),1fr))] gap-3">
          {gridDemoItems.map((slot) => (
            <div
              key={slot}
              className="rounded-surface border border-border bg-surface-muted p-3 text-center font-mono text-xs text-muted-foreground"
            >
              {slot} (&ge; 14rem / 224px)
            </div>
          ))}
        </div>
      </div>

      {/* Motion & Stacking Reference */}
      <div className="flex flex-wrap gap-2">
        <Badge variant="outline">duration-fast (120ms)</Badge>
        <Badge variant="outline">duration-base (200ms)</Badge>
        <Badge variant="outline">z-dropdown (20)</Badge>
        <Badge variant="outline">z-sticky (30)</Badge>
        <Badge variant="outline">z-overlay (40)</Badge>
        <Badge variant="outline">z-modal (50)</Badge>
      </div>

      {/* How to Control Everything Table */}
      <div className="space-y-2">
        <Paragraph size="xs" tone="muted" strong>
          Where &amp; how to change design system controls
        </Paragraph>
        <div className="overflow-x-auto rounded-control border border-border">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-border bg-surface-muted">
                <th scope="col" className="px-3 py-2.5 font-semibold text-foreground">
                  What you want to change
                </th>
                <th scope="col" className="px-3 py-2.5 font-semibold text-foreground">
                  File
                </th>
                <th scope="col" className="px-3 py-2.5 font-semibold text-foreground">
                  How to do it
                </th>
              </tr>
            </thead>
            <tbody>
              {controlGuide.map((row) => (
                <tr key={row.goal} className="border-b border-border last:border-b-0">
                  <th scope="row" className="px-3 py-2.5 font-medium text-foreground">
                    {row.goal}
                  </th>
                  <td className="px-3 py-2.5 font-mono text-primary-text">
                    {row.where}
                  </td>
                  <td className="px-3 py-2.5 text-muted-foreground">{row.how}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </ShowcaseSection>
  );
}
