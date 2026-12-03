// coding-standard: maintained
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import { Paragraph, Title } from "@/components/ui/typography";

const layers = [
  {
    title: "src/app/",
    description:
      "Routes and layouts only using route groups: (storefront) for shopper chrome and (dev) for internal design references.",
    tags: ["layout.tsx", "(storefront)/", "(dev)/", "error.tsx"],
  },
  {
    title: "src/components/ui/",
    description:
      "Lowercase shadcn-compatible primitives styled strictly from design tokens: Button, Card, Badge, Alert, and form controls.",
    tags: ["button.tsx", "card.tsx", "badge.tsx"],
  },
  {
    title: "src/features/",
    description:
      "Domain modules (home, catalog, cart, rfq, checkout) keeping business UI cleanly isolated by feature.",
    tags: ["features/home/"],
  },
  {
    title: "src/styles/ & docs/",
    description:
      "Single source of truth for colors (3 families), radii (8px max), shadows, motion, and AI contracts.",
    tags: ["tokens.css", "design-rules.md", "tokens-reference.md"],
  },
  {
    title: "src/providers/ & stores/",
    description:
      "Root client providers (ThemeProvider, QueryProvider) and Zustand client state stores.",
    tags: ["ThemeProvider", "QueryProvider", "useCartStore"],
  },
  {
    title: "src/schemas/, services/ & types/",
    description:
      "Zod validation schemas, typed data loaders, shared hooks, and TypeScript ecommerce domain contracts.",
    tags: ["zod", "services/", "types/", "hooks/"],
  },
];

export default function StructurePage() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <Title level={1}>
          Project architecture
        </Title>
        <Paragraph tone="muted" className="max-w-prose">
          Application source lives under{" "}
          <code className="rounded-xs bg-muted px-1 font-mono">src/</code> with
          clear boundaries between routes, primitives, features, state, and
          tokens. See{" "}
          <code className="rounded-xs bg-muted px-1 font-mono">
            docs/architecture.md
          </code>{" "}
          for the full contract.
        </Paragraph>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {layers.map((layer) => (
          <Card key={layer.title}>
            <CardHeader>
              <Title level={4} as="h2" className="font-mono">{layer.title}</Title>
              <CardDescription>{layer.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {layer.tags.map((tag) => (
                <Badge key={tag} variant="outline">
                  {tag}
                </Badge>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
