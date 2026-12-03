import {
  ActionsShowcase,
  DataShowcase,
  EcommerceShowcase,
  FeedbackShowcase,
  FormShowcase,
  LayoutAndControlShowcase,
  MediaShowcase,
  PatternsShowcase,
  TokensShowcase,
  TypographyShowcase,
} from "@/components/showcase";

const anchors = [
  { id: "tokens", label: "Tokens" },
  { id: "layout", label: "Containers & Guide" },
  { id: "ecommerce", label: "Ecommerce" },
  { id: "actions", label: "Actions" },
  { id: "patterns", label: "Patterns & States" },
  { id: "forms", label: "Forms" },
  { id: "data", label: "Data" },
  { id: "typography", label: "Typography" },
  { id: "media", label: "Media" },
  { id: "feedback", label: "Feedback" },
];

export default function ComponentsPage() {
  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Design system &amp; component reference
        </h1>
        <p className="max-w-prose text-sm text-muted-foreground">
          Every token, button variant, state, and ecommerce card in this system
          renders from{" "}
          <code className="rounded-xs bg-muted px-1 font-mono">
            src/styles/tokens.css
          </code>
          . Toggle light and dark themes from the header to inspect contrast.
        </p>
        <nav aria-label="On this page" className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
          {anchors.map((anchor) => (
            <a
              key={anchor.id}
              href={`#${anchor.id}`}
              className="font-medium text-primary-text hover:underline focus-visible:outline-2 focus-visible:outline-ring"
            >
              {anchor.label}
            </a>
          ))}
        </nav>
      </div>

      <TokensShowcase />
      <LayoutAndControlShowcase />
      <EcommerceShowcase />
      <ActionsShowcase />
      <PatternsShowcase />
      <FormShowcase />
      <DataShowcase />
      <TypographyShowcase />
      <MediaShowcase />
      <FeedbackShowcase />
    </div>
  );
}
